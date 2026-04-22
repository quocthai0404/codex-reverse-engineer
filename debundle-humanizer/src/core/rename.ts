import traverseModule, { type Binding, type NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import prettier from "prettier";
import type { BindingDossier, ParseSuccess, RenameProposal } from "./types.js";
import { generate, traverse } from "./babel-interop.js";

const RESERVED = new Set([
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "export",
  "extends",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "new",
  "return",
  "super",
  "switch",
  "this",
  "throw",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield",
]);

export interface AppliedRenameResult {
  code: string;
  accepted: RenameProposal[];
  rejected: RenameProposal[];
}

export interface RenameValidationOptions {
  dossiers?: BindingDossier[];
  minConfidence?: number;
  reportOnly?: boolean;
}

function isValidRename(name: string): boolean {
  return t.isValidIdentifier(name) && !RESERVED.has(name);
}

function isFunctionLikeBinding(binding: Binding, dossier?: BindingDossier): boolean {
  if (
    binding.path.isFunctionDeclaration() ||
    binding.path.isFunctionExpression() ||
    binding.path.isArrowFunctionExpression() ||
    binding.path.isImportDefaultSpecifier() ||
    binding.path.isImportNamespaceSpecifier() ||
    binding.path.isImportSpecifier()
  ) {
    return true;
  }

  if (binding.path.isVariableDeclarator()) {
    const init = binding.path.node.init;
    if (t.isFunctionExpression(init) || t.isArrowFunctionExpression(init)) {
      return true;
    }
  }

  if (dossier?.roleHints.includes("called_as_function") || dossier?.roleHints.includes("initializer_is_function")) {
    return true;
  }

  return binding.referencePaths.some((refPath) => refPath.parentPath?.isCallExpression() && refPath.key === "callee");
}

function hasIndexedAccess(binding: Binding, dossier?: BindingDossier): boolean {
  if (dossier?.roleHints.includes("indexed_access")) {
    return true;
  }

  return binding.referencePaths.some((refPath) => {
    if (!(refPath.parentPath?.isMemberExpression() && refPath.parentKey === "object")) {
      return false;
    }

    const property = refPath.parentPath.node.property;
    return (
      refPath.parentPath.node.computed &&
      (t.isNumericLiteral(property) || (t.isStringLiteral(property) && /^\d+$/.test(property.value)))
    );
  });
}

function looksHookName(name: string): boolean {
  return /^use[A-Z0-9_]/.test(name);
}

function looksActionLikeName(name: string): boolean {
  return /^(set|build|create|make|get|load|fetch|send|dispatch|open|navigate|render|handle|resolve|compute|format|parse|request|subscribe|emit|start|stop|apply|update|write|read)[A-Z0-9_]/.test(
    name,
  );
}

function looksTupleLikeName(name: string): boolean {
  return /(?:Tuple|Pair|Entry|Slot|Cache|Memo|State|Ref|Accessor|Record|List|Map|Set|Array|Object|Registry|Store)$/i.test(
    name,
  ) || /^(current|cached|memoized|state|slot|entry|record|pair|tuple)/i.test(name);
}

function getImportSource(binding: Binding): string | null {
  if (
    binding.path.isImportSpecifier() ||
    binding.path.isImportDefaultSpecifier() ||
    binding.path.isImportNamespaceSpecifier()
  ) {
    if (binding.path.parentPath?.isImportDeclaration()) {
      return binding.path.parentPath.node.source.value;
    }
  }

  return null;
}

function getInitializerCalleeBinding(binding: Binding): Binding | null {
  if (!binding.path.isVariableDeclarator()) {
    return null;
  }

  const init = binding.path.node.init;
  if (!t.isCallExpression(init)) {
    return null;
  }

  const callee = init.callee;
  if (t.isIdentifier(callee)) {
    return binding.path.scope.getBinding(callee.name) ?? null;
  }

  return null;
}

function isCallResultFromActionFactory(binding: Binding): boolean {
  const calleeBinding = getInitializerCalleeBinding(binding);
  if (!calleeBinding) {
    return false;
  }

  const calleeName = calleeBinding.identifier.name;
  const importSource = getImportSource(calleeBinding) ?? "";
  return (
    looksActionLikeName(calleeName) ||
    looksHookName(calleeName) ||
    /(send|request|fetch|navigate|dispatch|create|build|start|open|load|resolve|command|route)/i.test(importSource)
  );
}

function roleMismatchReason(binding: Binding, dossier: BindingDossier | undefined, newName: string): string | null {
  const functionLike = isFunctionLikeBinding(binding, dossier);
  if (looksHookName(newName) && !functionLike) {
    return "hook_name_non_function";
  }
  if (looksActionLikeName(newName) && !functionLike && !isCallResultFromActionFactory(binding)) {
    return "action_name_non_function";
  }
  if (hasIndexedAccess(binding, dossier) && !looksTupleLikeName(newName)) {
    return "indexed_value_non_tuple_name";
  }

  return null;
}

export async function applyValidatedRenames(
  parseResult: ParseSuccess,
  proposals: RenameProposal[],
  options: RenameValidationOptions = {},
): Promise<AppliedRenameResult> {
  const accepted: RenameProposal[] = [];
  const rejected: RenameProposal[] = [];
  const bindingMap = new Map<string, Binding>();
  const dossierMap = new Map((options.dossiers ?? []).map((dossier) => [dossier.id, dossier]));
  const minConfidence = options.minConfidence ?? 0.7;
  const reportOnly = options.reportOnly ?? false;

  traverse(parseResult.ast, {
    Scope(path: NodePath<t.Pattern | t.Scopable>) {
      for (const binding of Object.values(path.scope.bindings as Record<string, Binding>)) {
        const key = `${binding.identifier.name}@${binding.identifier.loc?.start.line ?? 0}:${binding.identifier.loc?.start.column ?? 0}`;
        bindingMap.set(key, binding);
      }
    },
  });

  for (const proposal of proposals) {
    const binding = proposal.bindingId ? bindingMap.get(proposal.bindingId) : undefined;
    const dossier = proposal.bindingId ? dossierMap.get(proposal.bindingId) : undefined;
    if (!binding) {
      rejected.push({ ...proposal, reason: `${proposal.reason} (binding_not_found)` });
      continue;
    }
    if (typeof proposal.confidence === "number" && proposal.confidence < minConfidence) {
      rejected.push({ ...proposal, reason: `${proposal.reason} (low_confidence<${minConfidence})` });
      continue;
    }
    if (!isValidRename(proposal.newName)) {
      rejected.push({ ...proposal, reason: `${proposal.reason} (invalid_identifier)` });
      continue;
    }
    if (binding.path.parentPath?.isExportNamedDeclaration() || binding.path.parentPath?.isExportDefaultDeclaration()) {
      rejected.push({ ...proposal, reason: `${proposal.reason} (export_stable)` });
      continue;
    }
    if (binding.scope.hasBinding(proposal.newName) || binding.scope.hasGlobal(proposal.newName)) {
      rejected.push({ ...proposal, reason: `${proposal.reason} (collision)` });
      continue;
    }
    const mismatchReason = roleMismatchReason(binding, dossier, proposal.newName);
    if (mismatchReason) {
      rejected.push({ ...proposal, reason: `${proposal.reason} (${mismatchReason})` });
      continue;
    }

    if (!reportOnly) {
      binding.scope.rename(binding.identifier.name, proposal.newName);
    }
    accepted.push(proposal);
  }

  const generated = generate(parseResult.ast, {
    comments: true,
    compact: false,
    jsescOption: {
      minimal: true,
    },
  }).code;

  const code = await prettier.format(generated, {
    parser: "babel",
    semi: true,
    singleQuote: false,
  });

  return {
    code,
    accepted,
    rejected,
  };
}
