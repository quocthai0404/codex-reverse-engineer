import { parse as parseBabel } from "@babel/parser";
import { parseModule as parseMeriyahModule, parseScript as parseMeriyahScript } from "meriyah";
import { parse as parseAcorn } from "acorn";
import type { ParseResult } from "./types.js";

const BABEL_PLUGINS = [
  "jsx",
  "typescript",
  "dynamicImport",
  "importAttributes",
  "topLevelAwait",
] as const;

export function parseWithFallback(code: string): ParseResult {
  const errors: string[] = [];

  try {
    return {
      ast: parseBabel(code, {
        sourceType: "unambiguous",
        allowReturnOutsideFunction: true,
        errorRecovery: false,
        plugins: [...BABEL_PLUGINS],
      }),
      parserUsed: "babel",
      errors,
    };
  } catch (error) {
    errors.push(`babel: ${String(error)}`);
  }

  try {
    const estreeAst = parseMeriyahModule(code, {
      next: true,
      ranges: true,
      module: true,
      jsx: true,
    });
    return {
      ast: null,
      estreeAst,
      parserUsed: "meriyah",
      errors,
    };
  } catch (error) {
    errors.push(`meriyah_module: ${String(error)}`);
  }

  try {
    const estreeAst = parseMeriyahScript(code, {
      next: true,
      ranges: true,
      module: false,
      jsx: true,
    });
    return {
      ast: null,
      estreeAst,
      parserUsed: "meriyah",
      errors,
    };
  } catch (error) {
    errors.push(`meriyah_script: ${String(error)}`);
  }

  try {
    const estreeAst = parseAcorn(code, {
      ecmaVersion: "latest",
      allowHashBang: true,
      sourceType: "module",
    });
    return {
      ast: null,
      estreeAst,
      parserUsed: "acorn",
      errors,
    };
  } catch (error) {
    errors.push(`acorn: ${String(error)}`);
  }

  return {
    ast: null,
    parserUsed: "none",
    errors,
  };
}
