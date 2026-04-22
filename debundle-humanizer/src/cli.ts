#!/usr/bin/env node

import { parseArgs } from "node:util";
import { scanInputDirectory } from "./core/scan.js";
import { buildRunOptions, resumePipeline, runPipeline } from "./core/pipeline.js";

function printUsage(): void {
  console.log(`debundle-humanizer

Usage:
  debundle scan <input>
  debundle run <input> --out <output> [--profile codex|generic] [--base-url URL] [--api-key-env ENV] [--model MODEL] [--max-concurrency N] [--llm-budget LIMIT] [--min-confidence N] [--max-reject-rate-for-apply N] [--min-accepted-renames-for-apply N] [--report-only] [--deterministic-only]
  debundle resume <output-or-run-dir>
`);
}

async function main(): Promise<void> {
  const [, , command, ...rest] = process.argv;
  if (!command || command === "--help" || command === "-h") {
    printUsage();
    return;
  }

  if (command === "scan") {
    const input = rest[0];
    if (!input) {
      throw new Error("scan requires <input>");
    }
    console.log(JSON.stringify(await scanInputDirectory(input), null, 2));
    return;
  }

  if (command === "resume") {
    const runDir = rest[0];
    if (!runDir) {
      throw new Error("resume requires <output-or-run-dir>");
    }
    const result = await resumePipeline(runDir);
    console.log(
      JSON.stringify(
        {
          resumed: true,
          inputDir: result.scan.inputDir,
          outputDir: result.state.outputDir,
          totalFiles: result.reports.length,
          touchedFiles: result.stats.touchedFiles,
          reusedReports: result.stats.reusedReports,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (command === "run") {
    const input = rest[0];
    if (!input) {
      throw new Error("run requires <input>");
    }

    const parsed = parseArgs({
      args: rest.slice(1),
      options: {
        out: { type: "string" },
        profile: { type: "string" },
        "base-url": { type: "string" },
        "api-key-env": { type: "string" },
        model: { type: "string" },
        "max-concurrency": { type: "string" },
        "llm-budget": { type: "string" },
        "min-confidence": { type: "string" },
        "max-reject-rate-for-apply": { type: "string" },
        "min-accepted-renames-for-apply": { type: "string" },
        "report-only": { type: "boolean" },
        "deterministic-only": { type: "boolean" },
      },
      allowPositionals: true,
    });

    const output = parsed.values.out;
    if (!output || typeof output !== "string") {
      throw new Error("run requires --out <output>");
    }

    const result = await runPipeline(buildRunOptions(input, output, parsed.values));
    console.log(
      JSON.stringify(
        {
          inputDir: result.scan.inputDir,
          outputDir: result.state.outputDir,
          totalFiles: result.reports.length,
          touchedFiles: result.stats.touchedFiles,
          reusedReports: result.stats.reusedReports,
          javaScriptFiles: result.scan.javaScriptFiles,
        },
        null,
        2,
      ),
    );
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
