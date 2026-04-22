import path from "node:path";
import { type NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import type { BundleType, FileScanEntry, ScanSummary } from "./types.js";
import { fileHash, isJavaScriptFile, walkDirectory } from "./fs.js";
import { readTextFile } from "./fs.js";
import { stripSourceMapArtifacts } from "./normalize.js";
import { parseWithFallback } from "./parser.js";
import { toPosixRelative } from "./utils.js";
import { traverse as traverseInterop } from "./babel-interop.js";

export function detectSourceKind(code: string): FileScanEntry["sourceKind"] {
  const hasImportExport = /\bimport\b|\bexport\b/.test(code);
  const hasCjs = /\brequire\s*\(|\bmodule\.exports\b|\bexports\./.test(code);

  if (hasImportExport && hasCjs) {
    return "hybrid";
  }
  if (hasImportExport) {
    return "esm";
  }
  if (hasCjs) {
    return "cjs";
  }
  return "plain";
}

export function detectLikelyBundleType(code: string, sourceKind: FileScanEntry["sourceKind"]): BundleType {
  if (/__webpack_require__|webpackBootstrap|webpackChunk/.test(code)) {
    return "webpack";
  }
  if (/function\s*\(\s*require\s*,\s*module\s*,\s*exports/.test(code) || /module\.exports\s*=\s*\{/.test(code)) {
    return "browserify";
  }
  if (sourceKind === "hybrid") {
    return "hybrid";
  }
  if (sourceKind === "esm") {
    return "esm";
  }
  if (sourceKind === "cjs") {
    return "cjs";
  }
  return "plain";
}

export function hasMalformedSourceMapTail(code: string): boolean {
  const index = code.lastIndexOf("sourceMappingURL=");
  if (index === -1) {
    return false;
  }

  const tail = code.slice(index);
  return /\.map\S/.test(tail);
}

function extractImportSources(code: string, parseAst: t.File | null): string[] {
  const sources = new Set<string>();

  if (parseAst) {
    traverseInterop(parseAst, {
      ImportDeclaration(path: NodePath<t.ImportDeclaration>) {
        sources.add(path.node.source.value);
      },
      CallExpression(path: NodePath<t.CallExpression>) {
        if (
          t.isIdentifier(path.node.callee, { name: "require" }) &&
          path.node.arguments.length >= 1 &&
          t.isStringLiteral(path.node.arguments[0])
        ) {
          sources.add(path.node.arguments[0].value);
        }
      },
    });
  } else {
    const importRegex = /import(?:["'\s]*[\w*{}\n\r\t, ]+from\s*)?["']([^"']+)["']/g;
    const requireRegex = /require\(\s*["']([^"']+)["']\s*\)/g;
    for (const regex of [importRegex, requireRegex]) {
      let match: RegExpExecArray | null;
      while ((match = regex.exec(code)) != null) {
        if (match[1]) {
          sources.add(match[1]);
        }
      }
    }
  }

  return [...sources];
}

export async function scanInputDirectory(inputDir: string): Promise<ScanSummary> {
  const allFiles = await walkDirectory(inputDir);
  const jsFiles = allFiles.filter(isJavaScriptFile);
  const files: FileScanEntry[] = [];

  for (const absolutePath of jsFiles) {
    const code = await readTextFile(absolutePath);
    const normalized = stripSourceMapArtifacts(code);
    const parseResult = parseWithFallback(normalized.code);
    const sourceKind = detectSourceKind(code);
    files.push({
      relativePath: toPosixRelative(inputDir, absolutePath),
      absolutePath: path.resolve(absolutePath),
      hash: await fileHash(absolutePath),
      size: Buffer.byteLength(code),
      sourceKind,
      likelyBundleType: detectLikelyBundleType(code, sourceKind),
      hasMalformedSourceMapTail: hasMalformedSourceMapTail(code),
      parserUsed: parseResult.parserUsed,
      parseStatus:
        parseResult.ast ? "parsed" :
        parseResult.parserUsed === "none" ? "failed" :
        "partial",
      importSources: extractImportSources(normalized.code, parseResult.ast),
    });
  }

  return {
    inputDir: path.resolve(inputDir),
    scannedAt: new Date().toISOString(),
    totalFiles: allFiles.length,
    javaScriptFiles: jsFiles.length,
    files,
  };
}
