import path from "node:path";
import { promises as fs } from "node:fs";
import type {
  CliRunOptions,
  FileProcessingReport,
  FileScanEntry,
  LlmChunk,
  ParseSuccess,
  RunStateFile,
  ScanSummary,
} from "./types.js";
import { parseBudget } from "./budget.js";
import { readTextFile, writeJsonFile, writeTextFile } from "./fs.js";
import { stripSourceMapArtifacts } from "./normalize.js";
import { parseWithFallback } from "./parser.js";
import { runDeterministicCleanup } from "./deterministic.js";
import { buildProfileHints } from "./profile.js";
import { chunkDossiersByScope, extractSemantics, extractSemanticsFromEstree } from "./semantic.js";
import { resolveLlmChunk } from "./llm.js";
import { shouldApplyRenamePreview } from "./qualityGate.js";
import { applyValidatedRenames } from "./rename.js";
import { outputPaths, writeFileReport, writeRunArtifacts } from "./reports.js";
import { chunk, ensureDir, runWithConcurrency, sha256 } from "./utils.js";
import { scanInputDirectory } from "./scan.js";

const LLM_CACHE_KEY_VERSION = 2;
const MAX_LLM_CANDIDATES_PER_FILE = 300;
const LARGE_FILE_FLAT_BATCH_THRESHOLD = 200;

function initialRunState(options: CliRunOptions): RunStateFile {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    inputDir: options.inputDir,
    outputDir: options.outputDir,
    profile: options.profile,
    model: options.model,
    baseUrl: options.baseUrl,
    apiKeyEnv: options.apiKeyEnv,
    deterministicOnly: options.deterministicOnly,
    maxConcurrency: options.maxConcurrency,
    budget: options.budget,
    minConfidence: options.minConfidence,
    reportOnly: options.reportOnly,
    maxRejectRateForApply: options.maxRejectRateForApply,
    minAcceptedRenamesForApply: options.minAcceptedRenamesForApply,
    fileStates: {},
  };
}

async function loadRunState(outputDir: string): Promise<RunStateFile | null> {
  const statePath = path.join(outputPaths(outputDir).runDir, "state.json");
  try {
    return JSON.parse(await fs.readFile(statePath, "utf8")) as RunStateFile;
  } catch {
    return null;
  }
}

async function loadExistingReport(outputDir: string, relativeReportPath: string | undefined): Promise<FileProcessingReport | null> {
  if (!relativeReportPath) {
    return null;
  }

  try {
    return JSON.parse(
      await fs.readFile(path.join(outputDir, relativeReportPath), "utf8"),
    ) as FileProcessingReport;
  } catch {
    return null;
  }
}

async function saveRunState(outputDir: string, state: RunStateFile): Promise<void> {
  state.updatedAt = new Date().toISOString();
  await writeJsonFile(path.join(outputPaths(outputDir).runDir, "state.json"), state);
}

function literalSignalCount(literalHints: string[]): number {
  return literalHints.filter(
    (hint) =>
      !hint.startsWith("index:") &&
      !hint.startsWith("callee:") &&
      !hint.startsWith("./") &&
      !hint.startsWith("../"),
  ).length;
}

function dossierSignalScore(dossier: LlmChunk["dossiers"][number]): number {
  let score = Math.min(dossier.references, 12);
  score += dossier.memberHints.length * 3;
  score += literalSignalCount(dossier.literalHints) * 2;
  score += dossier.exportStable ? 2 : 0;

  if (dossier.roleHints.includes("called_as_function")) score += 8;
  if (dossier.roleHints.includes("initializer_is_call")) score += 6;
  if (dossier.roleHints.includes("initializer_is_function")) score += 6;
  if (dossier.roleHints.includes("initialized_from_hook")) score += 7;
  if (dossier.roleHints.includes("indexed_access")) score += 4;
  if (dossier.roleHints.includes("imported_binding")) score -= 2;

  return score;
}

function isLowSignalImportedBinding(dossier: LlmChunk["dossiers"][number]): boolean {
  if (!dossier.roleHints.includes("imported_binding")) {
    return false;
  }

  const onlyStructuralLiterals = dossier.literalHints.every(
    (hint) =>
      hint.startsWith("./") ||
      hint.startsWith("../") ||
      hint.startsWith("index:") ||
      hint.startsWith("callee:"),
  );

  return (
    !dossier.roleHints.includes("called_as_function") &&
    !dossier.roleHints.includes("initializer_is_call") &&
    dossier.memberHints.length === 0 &&
    onlyStructuralLiterals &&
    dossier.references <= 2
  );
}

function selectLlmCandidates(candidates: LlmChunk["dossiers"]): {
  candidates: LlmChunk["dossiers"];
  prunedCount: number;
} {
  const ranked = candidates
    .map((candidate, index) => ({
      candidate,
      index,
      score: isLowSignalImportedBinding(candidate) ? Number.NEGATIVE_INFINITY : dossierSignalScore(candidate),
    }))
    .filter((entry) => Number.isFinite(entry.score))
    .sort((left, right) => right.score - left.score || right.candidate.references - left.candidate.references || left.index - right.index)
    .slice(0, Math.min(MAX_LLM_CANDIDATES_PER_FILE, candidates.length))
    .sort((left, right) => left.index - right.index)
    .map((entry) => entry.candidate);

  return {
    candidates: ranked,
    prunedCount: Math.max(0, candidates.length - ranked.length),
  };
}

function buildLlmChunks(
  file: FileScanEntry,
  extraction: ReturnType<typeof extractSemantics>,
  profileHints: ReturnType<typeof buildProfileHints>,
  options: CliRunOptions,
): { chunks: LlmChunk[]; prunedCount: number } {
  const selected = selectLlmCandidates(extraction.candidates);
  const grouped =
    selected.candidates.length > LARGE_FILE_FLAT_BATCH_THRESHOLD ?
      chunk(selected.candidates, 25) :
      coalesceTinyScopeChunks(chunkDossiersByScope(selected.candidates));

  return {
    prunedCount: selected.prunedCount,
    chunks: grouped.map((dossiers, index) => ({
    cacheKey: sha256(
      JSON.stringify({
        version: LLM_CACHE_KEY_VERSION,
        file: file.relativePath,
        scope: buildChunkScopeId(dossiers, index),
        dossiers,
        hints: profileHints,
        model: options.model,
        profile: options.profile,
        minConfidence: options.minConfidence,
      }),
    ),
    fileRelativePath: file.relativePath,
    scopeId: buildChunkScopeId(dossiers, index),
    moduleSummaryHint: extraction.moduleSummaryHint,
    interestingStrings: extraction.interestingStrings,
    dossiers,
    profileHints: [...profileHints.summaryHints, ...profileHints.renameHints],
  })),
  };
}

function buildChunkScopeId(dossiers: LlmChunk["dossiers"], index: number): string {
  if (dossiers.length === 0) {
    return `program:${index}`;
  }

  const uniqueScopes = [...new Set(dossiers.map((dossier) => dossier.scopeId))];
  if (uniqueScopes.length === 1) {
    return uniqueScopes[0] ?? `program:${index}`;
  }

  return `multi_scope:${uniqueScopes.length}:${uniqueScopes[0] ?? "unknown"}:${uniqueScopes.at(-1) ?? "unknown"}`;
}

function coalesceTinyScopeChunks(chunks: LlmChunk["dossiers"][]): LlmChunk["dossiers"][] {
  const merged: LlmChunk["dossiers"][] = [];
  let pending: LlmChunk["dossiers"] = [];

  for (const chunk of chunks) {
    if (chunk.length >= 4) {
      if (pending.length > 0) {
        merged.push(pending);
        pending = [];
      }
      merged.push(chunk);
      continue;
    }

    if (pending.length + chunk.length > 25) {
      merged.push(pending);
      pending = [];
    }
    pending = [...pending, ...chunk];
  }

  if (pending.length > 0) {
    merged.push(pending);
  }

  return merged;
}

async function processFile(
  file: FileScanEntry,
  scan: ScanSummary,
  options: CliRunOptions,
  state: RunStateFile,
): Promise<FileProcessingReport> {
  const source = await readTextFile(file.absolutePath);
  const normalized = stripSourceMapArtifacts(source);
  const parseResult = parseWithFallback(normalized.code);
  const deterministic = await runDeterministicCleanup(normalized.code, parseResult, file.likelyBundleType);
  const workingParseResult = parseWithFallback(deterministic.code);
  const report: FileProcessingReport = {
    relativePath: file.relativePath,
    absolutePath: file.absolutePath,
    hash: file.hash,
    size: file.size,
    parserUsed: workingParseResult.parserUsed,
    bundleType: deterministic.bundleType,
    transforms: [...normalized.transforms, ...deterministic.transforms],
    finalStatus: workingParseResult.ast || workingParseResult.estreeAst ? "completed" : "partial",
    errors: [...parseResult.errors, ...workingParseResult.errors],
    moduleSummary: "",
    interestingStrings: [],
    endpoints: [],
    ipcChannels: [],
    acceptedRenames: [],
    rejectedRenames: [],
    renameMode: "skipped",
  };

  let finalCode = deterministic.code;

  if (workingParseResult.ast || workingParseResult.estreeAst) {
    const extraction =
      workingParseResult.ast ?
        extractSemantics(workingParseResult as ParseSuccess) :
        extractSemanticsFromEstree(workingParseResult.estreeAst);
    const profileHints = buildProfileHints(options.profile, normalized.code, extraction.interestingStrings);
    report.moduleSummary = [extraction.moduleSummaryHint, ...profileHints.summaryHints].filter(Boolean).join(" ");
    report.interestingStrings = extraction.interestingStrings;
    report.endpoints = extraction.endpoints;
    report.ipcChannels = extraction.ipcChannels;

    if (workingParseResult.ast) {
      const proposals = [];
      const llmWork = buildLlmChunks(file, extraction, profileHints, options);
      if (llmWork.prunedCount > 0) {
        report.errors.push(`llm_note: pruned ${llmWork.prunedCount} low-signal rename candidates before batching`);
      }

      for (const chunk of llmWork.chunks) {
        const llmResult = await resolveLlmChunk(outputPaths(options.outputDir).runDir, chunk, options);
        if (llmResult.response == null) {
          if (!options.deterministicOnly) {
            report.finalStatus = report.finalStatus === "completed" ? "llm_skipped" : report.finalStatus;
          }
          continue;
        }
        report.moduleSummary = llmResult.response.module_summary || report.moduleSummary;
        proposals.push(...llmResult.response.renames);
        report.errors.push(...llmResult.response.notes.map((note) => `llm_note: ${note}`));
      }

      if (proposals.length > 0) {
        const preview = await applyValidatedRenames(workingParseResult as ParseSuccess, proposals, {
          dossiers: extraction.candidates,
          minConfidence: options.minConfidence,
          reportOnly: true,
        });
        report.acceptedRenames = preview.accepted;
        report.rejectedRenames = preview.rejected;

        if (options.reportOnly) {
          report.renameMode = "report_only";
        } else {
          const applyDecision = shouldApplyRenamePreview(preview.accepted, preview.rejected, {
            maxRejectRateForApply: options.maxRejectRateForApply ?? 0.35,
            minAcceptedRenamesForApply: options.minAcceptedRenamesForApply ?? 1,
          });

          if (applyDecision.apply) {
            const applied = await applyValidatedRenames(workingParseResult as ParseSuccess, preview.accepted, {
              dossiers: extraction.candidates,
              minConfidence: options.minConfidence,
              reportOnly: false,
            });
            finalCode = applied.code;
            report.renameMode = "applied";
            report.acceptedRenames = applied.accepted;
            report.rejectedRenames = [...preview.rejected, ...applied.rejected];
          } else {
            report.renameMode = "quality_skipped";
            report.errors.push(`llm_note: skipped rename apply due to quality gate (${applyDecision.reason})`);
          }
        }
      }
    }
  }

  const outputPath = path.join(outputPaths(options.outputDir).readableDir, file.relativePath);
  await writeTextFile(outputPath, finalCode);
  report.outputPath = path.relative(options.outputDir, outputPath).split(path.sep).join("/");
  const reportPath = await writeFileReport(options.outputDir, report);
  state.fileStates[file.relativePath] = {
    hash: file.hash,
    status: report.finalStatus,
    reportPath: path.relative(options.outputDir, reportPath).split(path.sep).join("/"),
  };
  await saveRunState(options.outputDir, state);

  return report;
}

export async function runPipeline(options: CliRunOptions): Promise<{
  scan: ScanSummary;
  reports: FileProcessingReport[];
  state: RunStateFile;
  stats: { touchedFiles: number; reusedReports: number };
}> {
  const scan = await scanInputDirectory(options.inputDir);
  const state = (await loadRunState(options.outputDir)) ?? initialRunState(options);
  state.inputDir = options.inputDir;
  state.outputDir = options.outputDir;
  state.profile = options.profile;
  state.model = options.model;
  state.baseUrl = options.baseUrl;
  state.apiKeyEnv = options.apiKeyEnv;
  state.deterministicOnly = options.deterministicOnly;
  state.maxConcurrency = options.maxConcurrency;
  state.budget = options.budget;
  state.minConfidence = options.minConfidence;
  state.reportOnly = options.reportOnly;
  state.maxRejectRateForApply = options.maxRejectRateForApply;
  state.minAcceptedRenamesForApply = options.minAcceptedRenamesForApply;
  await ensureDir(outputPaths(options.outputDir).readableDir);
  await ensureDir(outputPaths(options.outputDir).reportsDir);
  await ensureDir(outputPaths(options.outputDir).runDir);
  await saveRunState(options.outputDir, state);

  const reports = new Array<FileProcessingReport>();
  let reusedReports = 0;
  let touchedFiles = 0;
  await runWithConcurrency(scan.files, options.maxConcurrency, async (file) => {
    const current = state.fileStates[file.relativePath];
    if (current && current.hash === file.hash) {
      const existingReport = await loadExistingReport(options.outputDir, current.reportPath);
      if (existingReport) {
        reports.push(existingReport);
        reusedReports += 1;
      }
      return;
    }
    touchedFiles += 1;
    reports.push(await processFile(file, scan, options, state));
  });

  await writeRunArtifacts(options.outputDir, scan, reports, state);
  return { scan, reports, state, stats: { touchedFiles, reusedReports } };
}

export async function resumePipeline(runDirInput: string): Promise<{
  scan: ScanSummary;
  reports: FileProcessingReport[];
  state: RunStateFile;
  stats: { touchedFiles: number; reusedReports: number };
}> {
  const outputDir =
    path.basename(runDirInput) === ".debundle-run" ? path.dirname(runDirInput) : runDirInput;
  const state = await loadRunState(outputDir);
  if (!state) {
    throw new Error(`Run state not found in ${outputDir}`);
  }

  const options: CliRunOptions = {
    inputDir: state.inputDir,
    outputDir: state.outputDir,
    profile: state.profile,
    model: state.model,
    baseUrl: state.baseUrl,
    apiKeyEnv: state.apiKeyEnv,
    deterministicOnly: state.deterministicOnly,
    maxConcurrency: state.maxConcurrency,
    budget: state.budget,
    minConfidence: state.minConfidence,
    reportOnly: state.reportOnly,
    maxRejectRateForApply: state.maxRejectRateForApply,
    minAcceptedRenamesForApply: state.minAcceptedRenamesForApply,
  };

  return runPipeline(options);
}

export function buildRunOptions(
  inputDir: string,
  outputDir: string,
  options: Record<string, string | boolean | undefined>,
): CliRunOptions {
  const maxConcurrencyValue =
    typeof options["max-concurrency"] === "string" ? Number(options["max-concurrency"]) : NaN;
  const minConfidenceValue =
    typeof options["min-confidence"] === "string" ? Number(options["min-confidence"]) : NaN;
  const maxRejectRateForApplyValue =
    typeof options["max-reject-rate-for-apply"] === "string" ? Number(options["max-reject-rate-for-apply"]) : NaN;
  const minAcceptedRenamesForApplyValue =
    typeof options["min-accepted-renames-for-apply"] === "string" ? Number(options["min-accepted-renames-for-apply"]) : NaN;

  return {
    inputDir: path.resolve(inputDir),
    outputDir: path.resolve(outputDir),
    profile: (options.profile as CliRunOptions["profile"]) ?? "generic",
    baseUrl: typeof options["base-url"] === "string" ? options["base-url"] : undefined,
    apiKeyEnv: typeof options["api-key-env"] === "string" ? options["api-key-env"] : undefined,
    model: typeof options.model === "string" ? options.model : undefined,
    deterministicOnly: Boolean(options["deterministic-only"]),
    reportOnly: Boolean(options["report-only"]),
    maxConcurrency: Number.isFinite(maxConcurrencyValue) && maxConcurrencyValue > 0 ? maxConcurrencyValue : 1,
    budget: parseBudget(typeof options["llm-budget"] === "string" ? options["llm-budget"] : undefined),
    minConfidence:
      Number.isFinite(minConfidenceValue) && minConfidenceValue >= 0 && minConfidenceValue <= 1 ?
        minConfidenceValue :
        0.7,
    maxRejectRateForApply:
      Number.isFinite(maxRejectRateForApplyValue) && maxRejectRateForApplyValue >= 0 && maxRejectRateForApplyValue <= 1 ?
        maxRejectRateForApplyValue :
        0.35,
    minAcceptedRenamesForApply:
      Number.isFinite(minAcceptedRenamesForApplyValue) && minAcceptedRenamesForApplyValue >= 0 ?
        minAcceptedRenamesForApplyValue :
        1,
  };
}
