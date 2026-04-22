import path from "node:path";
import type { FileProcessingReport, RunStateFile, ScanSummary } from "./types.js";
import { writeJsonFile, writeTextFile } from "./fs.js";
import { ensureDir, sanitizeFileComponent } from "./utils.js";

export function outputPaths(outputDir: string) {
  return {
    readableDir: path.join(outputDir, "readable"),
    reportsDir: path.join(outputDir, "reports"),
    runDir: path.join(outputDir, ".debundle-run"),
  };
}

export async function writeFileReport(outputDir: string, report: FileProcessingReport): Promise<string> {
  const { reportsDir } = outputPaths(outputDir);
  const filePath = path.join(reportsDir, "files", `${sanitizeFileComponent(report.relativePath)}.json`);
  await writeJsonFile(filePath, report);
  return filePath;
}

export async function writeRunArtifacts(
  outputDir: string,
  scan: ScanSummary,
  reports: FileProcessingReport[],
  state: RunStateFile,
): Promise<void> {
  const { reportsDir, runDir } = outputPaths(outputDir);
  await ensureDir(reportsDir);
  await ensureDir(runDir);

  await writeJsonFile(path.join(reportsDir, "manifest.json"), {
    generatedAt: new Date().toISOString(),
    inputDir: scan.inputDir,
    totalFiles: scan.totalFiles,
    javaScriptFiles: scan.javaScriptFiles,
    processedFiles: reports.length,
    files: reports.map((report) => ({
      relativePath: report.relativePath,
      finalStatus: report.finalStatus,
      parserUsed: report.parserUsed,
      bundleType: report.bundleType,
      renameMode: report.renameMode,
      outputPath: report.outputPath ?? null,
    })),
  });

  await writeJsonFile(
    path.join(reportsDir, "modules.json"),
    reports.map((report) => ({
      relativePath: report.relativePath,
      moduleSummary: report.moduleSummary,
      interestingStrings: report.interestingStrings,
      endpoints: report.endpoints,
      ipcChannels: report.ipcChannels,
    })),
  );

  await writeJsonFile(
    path.join(reportsDir, "renames.json"),
    reports.map((report) => ({
      relativePath: report.relativePath,
      renameMode: report.renameMode,
      acceptedRenames: report.acceptedRenames,
      rejectedRenames: report.rejectedRenames,
    })),
  );

  const lines = [
    "# debundle-humanizer report",
    "",
    `- Input: \`${scan.inputDir}\``,
    `- Processed JS files: ${scan.javaScriptFiles}`,
    `- Output tree: \`${outputPaths(outputDir).readableDir}\``,
    "",
    "## Files",
    "",
    ...reports.map(
      (report) =>
        `- \`${report.relativePath}\` -> ${report.finalStatus} (${report.parserUsed}, ${report.bundleType}, rename mode: ${report.renameMode}, accepted renames: ${report.acceptedRenames.length}, rejected renames: ${report.rejectedRenames.length})`,
    ),
  ];
  await writeTextFile(path.join(reportsDir, "README.md"), `${lines.join("\n")}\n`);
  await writeJsonFile(path.join(runDir, "state.json"), state);
}
