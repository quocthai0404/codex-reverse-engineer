import type { File } from "@babel/types";

export type ParserUsed = "babel" | "meriyah" | "acorn" | "none";
export type BundleType = "webpack" | "browserify" | "esm" | "cjs" | "hybrid" | "plain";
export type ProfileName = "generic" | "codex";
export type BudgetKind = "tokens" | "usd";

export interface BudgetState {
  kind: BudgetKind;
  limit: number;
  consumed: number;
}

export interface FileScanEntry {
  relativePath: string;
  absolutePath: string;
  hash: string;
  size: number;
  sourceKind: "esm" | "cjs" | "hybrid" | "plain";
  likelyBundleType: BundleType;
  hasMalformedSourceMapTail: boolean;
  parserUsed: ParserUsed;
  parseStatus: "parsed" | "partial" | "failed";
  importSources: string[];
}

export interface ScanSummary {
  inputDir: string;
  scannedAt: string;
  totalFiles: number;
  javaScriptFiles: number;
  files: FileScanEntry[];
}

export interface ParseSuccess {
  ast: File;
  estreeAst?: unknown;
  parserUsed: ParserUsed;
  errors: string[];
}

export interface ParseFailure {
  ast: null;
  estreeAst?: unknown;
  parserUsed: ParserUsed;
  errors: string[];
}

export type ParseResult = ParseSuccess | ParseFailure;

export interface DeterministicCleanupResult {
  code: string;
  transforms: string[];
  parserUsed: ParserUsed;
  bundleType: BundleType;
}

export interface BindingDossier {
  id: string;
  name: string;
  kind: string;
  scopeId: string;
  scopeType: string;
  loc: string;
  references: number;
  roleHints: string[];
  literalHints: string[];
  memberHints: string[];
  exportStable: boolean;
}

export interface SemanticExtraction {
  moduleSummaryHint: string;
  candidates: BindingDossier[];
  interestingStrings: string[];
  endpoints: string[];
  ipcChannels: string[];
  notes: string[];
}

export interface RenameProposal {
  bindingId?: string;
  oldName: string;
  newName: string;
  reason: string;
  confidence?: number;
}

export interface LlmChunk {
  cacheKey: string;
  fileRelativePath: string;
  scopeId: string;
  moduleSummaryHint: string;
  interestingStrings: string[];
  dossiers: BindingDossier[];
  profileHints: string[];
}

export interface LlmResponse {
  module_summary: string;
  renames: RenameProposal[];
  notes: string[];
}

export interface LlmOptions {
  baseUrl?: string;
  apiKeyEnv?: string;
  model?: string;
  deterministicOnly: boolean;
  budget?: BudgetState;
  minConfidence?: number;
  reportOnly?: boolean;
  maxRejectRateForApply?: number;
  minAcceptedRenamesForApply?: number;
}

export interface CliRunOptions extends LlmOptions {
  inputDir: string;
  outputDir: string;
  profile: ProfileName;
  maxConcurrency: number;
}

export interface FileProcessingReport {
  relativePath: string;
  absolutePath: string;
  hash: string;
  size: number;
  parserUsed: ParserUsed;
  bundleType: BundleType;
  transforms: string[];
  finalStatus: "completed" | "partial" | "failed" | "llm_skipped";
  errors: string[];
  moduleSummary: string;
  interestingStrings: string[];
  endpoints: string[];
  ipcChannels: string[];
  acceptedRenames: RenameProposal[];
  rejectedRenames: RenameProposal[];
  renameMode: "applied" | "report_only" | "quality_skipped" | "skipped";
  outputPath?: string;
}

export interface RunStateFile {
  version: 1;
  createdAt: string;
  updatedAt: string;
  inputDir: string;
  outputDir: string;
  profile: ProfileName;
  model?: string;
  baseUrl?: string;
  apiKeyEnv?: string;
  deterministicOnly: boolean;
  maxConcurrency: number;
  budget?: BudgetState;
  minConfidence?: number;
  reportOnly?: boolean;
  maxRejectRateForApply?: number;
  minAcceptedRenamesForApply?: number;
  fileStates: Record<string, { hash: string; status: FileProcessingReport["finalStatus"]; reportPath?: string }>;
}

export interface ProfileHints {
  summaryHints: string[];
  renameHints: string[];
}
