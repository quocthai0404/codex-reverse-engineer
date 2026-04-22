import traverseModule, { type Binding, type NodePath } from "@babel/traverse";
import prettier from "prettier";
import { generate as generateEstree } from "astring";
import * as t from "@babel/types";
import type { BundleType, DeterministicCleanupResult, ParseResult } from "./types.js";
import { generate, traverse } from "./babel-interop.js";

async function maybeRunWebcrack(code: string, bundleType: BundleType): Promise<{ code: string; applied: boolean }> {
  if (bundleType !== "webpack" && bundleType !== "browserify") {
    return { code, applied: false };
  }

  try {
    const mod = await import("webcrack");
    if (typeof mod.webcrack !== "function") {
      return { code, applied: false };
    }

    const result = await mod.webcrack(code);
    if (result?.code && typeof result.code === "string") {
      return {
        code: result.code,
        applied: result.code !== code,
      };
    }
  } catch {
    return { code, applied: false };
  }

  return { code, applied: false };
}

function normalizeWrapperParams(parseResult: Extract<ParseResult, { ast: t.File }>): boolean {
  let changed = false;

  traverse(parseResult.ast, {
    Function(path: NodePath<t.Function>) {
      if (path.node.params.length < 2) {
        return;
      }

      const bindings = path.scope.bindings as Record<string, Binding>;
      for (const binding of Object.values(bindings)) {
        const name = binding.identifier.name;
        if (name.length > 2) {
          continue;
        }

        const memberProps = new Set<string>();
        let calledAsFunction = false;
        for (const refPath of binding.referencePaths) {
          if (refPath.parentPath?.isCallExpression() && refPath.key === "callee") {
            calledAsFunction = true;
          }
          if (refPath.parentPath?.isMemberExpression() && refPath.parentKey === "object") {
            const property = refPath.parentPath.node.property;
            if (t.isIdentifier(property) && !refPath.parentPath.node.computed) {
              memberProps.add(property.name);
            }
          }
        }

        const targetName =
          memberProps.has("exports") ? "module" :
          calledAsFunction ? "require" :
          memberProps.has("default") || memberProps.has("__esModule") ? "exports" :
          null;

        if (!targetName || binding.scope.hasBinding(targetName) || binding.scope.hasGlobal(targetName)) {
          continue;
        }

        binding.scope.rename(binding.identifier.name, targetName);
        changed = true;
      }
    },
  });

  return changed;
}

export async function runDeterministicCleanup(
  code: string,
  parseResult: ParseResult,
  bundleType: BundleType,
): Promise<DeterministicCleanupResult> {
  const transforms: string[] = [];
  let workingCode = code;
  let parserUsed = parseResult.parserUsed;

  const webcrackResult = await maybeRunWebcrack(workingCode, bundleType);
  if (webcrackResult.applied) {
    workingCode = webcrackResult.code;
    transforms.push("webcrack");
  }

  if (parseResult.ast) {
    if (normalizeWrapperParams(parseResult)) {
      transforms.push("normalize_wrapper_params");
    }

    workingCode = generate(parseResult.ast, {
      comments: true,
      compact: false,
      jsescOption: {
        minimal: true,
      },
    }).code;
    try {
      workingCode = await prettier.format(workingCode, {
        parser: "babel",
        semi: true,
        singleQuote: false,
      });
      transforms.push("prettier");
    } catch {
      // Keep generated Babel code if prettier cannot parse it.
    }
  } else if (parseResult.estreeAst) {
    workingCode = `${generateEstree(parseResult.estreeAst as Parameters<typeof generateEstree>[0])}\n`;
    transforms.push("astring");
  }

  return {
    code: workingCode,
    transforms,
    parserUsed,
    bundleType,
  };
}
