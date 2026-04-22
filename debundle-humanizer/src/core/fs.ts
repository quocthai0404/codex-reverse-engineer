import path from "node:path";
import { promises as fs } from "node:fs";
import { ensureDir, sha256, toPosixRelative } from "./utils.js";

export async function walkDirectory(rootDir: string): Promise<string[]> {
  const entries = await fs.readdir(rootDir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const absolutePath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walkDirectory(absolutePath));
      continue;
    }
    files.push(absolutePath);
  }

  return files.sort();
}

export async function readTextFile(filePath: string): Promise<string> {
  return fs.readFile(filePath, "utf8");
}

export async function writeTextFile(filePath: string, content: string): Promise<void> {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, content, "utf8");
}

export async function writeJsonFile(filePath: string, value: unknown): Promise<void> {
  await writeTextFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

export async function fileHash(filePath: string): Promise<string> {
  return sha256(await readTextFile(filePath));
}

export function isJavaScriptFile(filePath: string): boolean {
  return /\.(?:c|m)?js$/i.test(filePath);
}

export function relativeReportPath(outputDir: string, reportPath: string): string {
  return toPosixRelative(outputDir, reportPath);
}
