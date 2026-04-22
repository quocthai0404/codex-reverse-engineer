import { type Binding, type NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import type { BindingDossier, ParseSuccess, SemanticExtraction } from "./types.js";
import { chunk, unique } from "./utils.js";
import { traverse } from "./babel-interop.js";

const GENERIC_MINIFIED_NAMES = new Set([
  "e",
  "t",
  "n",
  "r",
  "i",
  "a",
  "o",
  "s",
  "c",
  "l",
  "u",
  "d",
  "f",
  "p",
  "m",
  "h",
  "g",
  "_",
]);

function scopeIdForPath(path: NodePath<t.Node>): string {
  const loc = path.node.loc?.start;
  if (!loc) {
    return `${path.node.type}:0:0`;
  }
  return `${path.node.type}:${loc.line}:${loc.column}`;
}

function locForNode(node: t.Node): string {
  const start = node.loc?.start;
  if (!start) {
    return "0:0";
  }
  return `${start.line}:${start.column}`;
}

function isCandidateName(name: string): boolean {
  return GENERIC_MINIFIED_NAMES.has(name) || name.length <= 2 || /^_?0x[a-f0-9]+$/i.test(name);
}

function summariseBinding(binding: NodePath<t.Identifier>["scope"]["bindings"][string]): BindingDossier {
  const roleHints = new Set<string>();
  const literalHints = new Set<string>();
  const memberHints = new Set<string>();

  if (
    binding.path.isImportSpecifier() ||
    binding.path.isImportDefaultSpecifier() ||
    binding.path.isImportNamespaceSpecifier()
  ) {
    const source =
      binding.path.parentPath?.isImportDeclaration() ?
        binding.path.parentPath.node.source.value :
        undefined;
    if (typeof source === "string") {
      literalHints.add(source);
      roleHints.add("imported_binding");
    }
  }

  if (binding.kind === "param") {
    roleHints.add("function_param");
  }

  for (const refPath of binding.referencePaths) {
    if (refPath.parentPath?.isCallExpression() && refPath.key === "callee") {
      roleHints.add("called_as_function");
    }
    if (refPath.parentPath?.isMemberExpression() && refPath.parentKey === "object") {
      const property = refPath.parentPath.node.property;
      if (t.isIdentifier(property) && !refPath.parentPath.node.computed) {
        memberHints.add(property.name);
      }
      if (refPath.parentPath.node.computed) {
        if (t.isNumericLiteral(property)) {
          roleHints.add("indexed_access");
          literalHints.add(`index:${property.value}`);
        }
        if (t.isStringLiteral(property) && /^\d+$/.test(property.value)) {
          roleHints.add("indexed_access");
          literalHints.add(`index:${property.value}`);
        }
      }
    }
    const stringParent = refPath.findParent((candidate: NodePath<t.Node>) => candidate.isStringLiteral());
    if (stringParent?.isStringLiteral()) {
      literalHints.add(stringParent.node.value);
    }
  }

  if (binding.path.isVariableDeclarator()) {
    const init = binding.path.node.init;
    if (t.isCallExpression(init)) {
      roleHints.add("initializer_is_call");
      const callee = init.callee;
      if (t.isIdentifier(callee)) {
        literalHints.add(`callee:${callee.name}`);
        if (/^use[A-Z]/.test(callee.name)) {
          roleHints.add("initialized_from_hook");
        }
      }
      if (t.isMemberExpression(callee) && t.isIdentifier(callee.property) && !callee.computed) {
        memberHints.add(`init_call:${callee.property.name}`);
      }
    }
    if (t.isFunctionExpression(init) || t.isArrowFunctionExpression(init)) {
      roleHints.add("initializer_is_function");
    }
  }

  return {
    id: `${binding.identifier.name}@${locForNode(binding.identifier)}`,
    name: binding.identifier.name,
    kind: binding.kind,
    scopeId: scopeIdForPath(binding.path),
    scopeType: binding.scope.block.type,
    loc: locForNode(binding.identifier),
    references: binding.referencePaths.length,
    roleHints: [...roleHints],
    literalHints: [...literalHints].slice(0, 10),
    memberHints: [...memberHints].slice(0, 10),
    exportStable:
      binding.path.parentPath?.isExportNamedDeclaration() === true ||
      binding.path.parentPath?.isExportDefaultDeclaration() === true,
  };
}

export function extractSemantics(parseResult: ParseSuccess): SemanticExtraction {
  const interestingStrings = new Set<string>();
  const endpoints = new Set<string>();
  const ipcChannels = new Set<string>();
  const candidates: BindingDossier[] = [];
  const notes = new Set<string>();

  traverse(parseResult.ast, {
    StringLiteral(path: NodePath<t.StringLiteral>) {
      const value = path.node.value;
      if (value.length < 3) {
        return;
      }
      interestingStrings.add(value);
      if (/https?:\/\//.test(value) || value.includes("/backend-api")) {
        endpoints.add(value);
      }
      if (value.includes(":") && /^[a-z0-9_:-]+$/i.test(value)) {
        ipcChannels.add(value);
      }
    },
    TemplateElement(path: NodePath<t.TemplateElement>) {
      const value = path.node.value.cooked?.trim();
      if (!value || value.length < 3) {
        return;
      }
      interestingStrings.add(value);
    },
    Program(path: NodePath<t.Program>) {
      for (const binding of Object.values(path.scope.bindings as Record<string, Binding>)) {
        if (isCandidateName(binding.identifier.name)) {
          candidates.push(summariseBinding(binding));
        }
      }
    },
    Function(path: NodePath<t.Function>) {
      for (const binding of Object.values(path.scope.bindings as Record<string, Binding>)) {
        if (isCandidateName(binding.identifier.name)) {
          candidates.push(summariseBinding(binding));
        }
      }
    },
  });

  if (ipcChannels.size > 0) {
    notes.add("Detected string markers that look like IPC channel names.");
  }
  if (endpoints.size > 0) {
    notes.add("Detected URL or backend endpoint strings.");
  }

  return {
    moduleSummaryHint: [
      `Module contains ${candidates.length} rename candidates.`,
      endpoints.size > 0 ? `Endpoint-like strings: ${[...endpoints].slice(0, 3).join(", ")}` : undefined,
      ipcChannels.size > 0 ? `IPC-like strings: ${[...ipcChannels].slice(0, 3).join(", ")}` : undefined,
    ].filter(Boolean).join(" "),
    candidates: unique(candidates.map((candidate) => JSON.stringify(candidate))).map((value) =>
      JSON.parse(value) as BindingDossier,
    ),
    interestingStrings: [...interestingStrings].slice(0, 200),
    endpoints: [...endpoints],
    ipcChannels: [...ipcChannels],
    notes: [...notes],
  };
}

export function chunkDossiersByScope(candidates: BindingDossier[]): BindingDossier[][] {
  const grouped = new Map<string, BindingDossier[]>();
  for (const candidate of candidates) {
    const group = grouped.get(candidate.scopeId) ?? [];
    group.push(candidate);
    grouped.set(candidate.scopeId, group);
  }

  const chunks: BindingDossier[][] = [];
  for (const group of grouped.values()) {
    chunks.push(...chunk(group, 25));
  }
  return chunks;
}

function walkEstree(node: unknown, visitor: (node: Record<string, unknown>) => void): void {
  if (!node || typeof node !== "object") {
    return;
  }

  const record = node as Record<string, unknown>;
  if (typeof record.type === "string") {
    visitor(record);
  }

  for (const value of Object.values(record)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        walkEstree(item, visitor);
      }
      continue;
    }
    walkEstree(value, visitor);
  }
}

export function extractSemanticsFromEstree(estreeAst: unknown): SemanticExtraction {
  const interestingStrings = new Set<string>();
  const endpoints = new Set<string>();
  const ipcChannels = new Set<string>();
  const candidates: BindingDossier[] = [];

  walkEstree(estreeAst, (node) => {
    if (node.type === "Literal" && typeof node.value === "string") {
      const value = node.value;
      if (value.length >= 3) {
        interestingStrings.add(value);
      }
      if (/https?:\/\//.test(value) || value.includes("/backend-api")) {
        endpoints.add(value);
      }
      if (value.includes(":") && /^[a-z0-9_:-]+$/i.test(value)) {
        ipcChannels.add(value);
      }
    }

    if (node.type === "ImportDeclaration" && typeof (node.source as Record<string, unknown> | undefined)?.value === "string") {
      interestingStrings.add(String((node.source as Record<string, unknown>).value));
    }

    if (node.type === "VariableDeclarator") {
      const id = node.id as Record<string, unknown> | undefined;
      if (id?.type === "Identifier" && typeof id.name === "string" && isCandidateName(id.name)) {
        candidates.push({
          id: `${id.name}@0:0`,
          name: id.name,
          kind: "var",
          scopeId: "estree:program",
          scopeType: "Program",
          loc: "0:0",
          references: 0,
          roleHints: [],
          literalHints: [],
          memberHints: [],
          exportStable: false,
        });
      }
    }
  });

  return {
    moduleSummaryHint: [
      `ESTree fallback parse succeeded.`,
      `Module contains ${candidates.length} rename-like candidates without Babel scope data.`,
      endpoints.size > 0 ? `Endpoint-like strings: ${[...endpoints].slice(0, 3).join(", ")}` : undefined,
      ipcChannels.size > 0 ? `IPC-like strings: ${[...ipcChannels].slice(0, 3).join(", ")}` : undefined,
    ].filter(Boolean).join(" "),
    candidates,
    interestingStrings: [...interestingStrings].slice(0, 200),
    endpoints: [...endpoints],
    ipcChannels: [...ipcChannels],
    notes: ["Using ESTree fallback; rename application is disabled for this file."],
  };
}
