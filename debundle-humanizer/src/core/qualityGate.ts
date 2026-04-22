import type { RenameProposal } from "./types.js";

const MISMATCH_REASON_PATTERN =
  /(hook_name_non_function|action_name_non_function|indexed_value_non_tuple_name|collision|invalid_identifier|export_stable)/;

export interface RenameQualitySummary {
  accepted: number;
  rejected: number;
  total: number;
  rejectRate: number;
  mismatchCount: number;
  lowConfidenceCount: number;
}

export interface RenameQualityGateOptions {
  maxRejectRateForApply: number;
  minAcceptedRenamesForApply: number;
}

export interface RenameApplyDecision {
  apply: boolean;
  summary: RenameQualitySummary;
  reason?: string;
}

export function computeRenameQualitySummary(
  accepted: RenameProposal[],
  rejected: RenameProposal[],
): RenameQualitySummary {
  const acceptedCount = accepted.length;
  const rejectedCount = rejected.length;
  const total = acceptedCount + rejectedCount;

  return {
    accepted: acceptedCount,
    rejected: rejectedCount,
    total,
    rejectRate: total > 0 ? rejectedCount / total : 0,
    mismatchCount: rejected.filter((proposal) => MISMATCH_REASON_PATTERN.test(String(proposal.reason ?? ""))).length,
    lowConfidenceCount: rejected.filter((proposal) => String(proposal.reason ?? "").includes("low_confidence")).length,
  };
}

export function shouldApplyRenamePreview(
  accepted: RenameProposal[],
  rejected: RenameProposal[],
  options: RenameQualityGateOptions,
): RenameApplyDecision {
  const summary = computeRenameQualitySummary(accepted, rejected);

  if (summary.accepted < options.minAcceptedRenamesForApply) {
    return {
      apply: false,
      summary,
      reason: `accepted renames ${summary.accepted} below minimum ${options.minAcceptedRenamesForApply}`,
    };
  }

  if (summary.total > 0 && summary.rejectRate > options.maxRejectRateForApply) {
    return {
      apply: false,
      summary,
      reason: `reject rate ${summary.rejectRate.toFixed(2)} above threshold ${options.maxRejectRateForApply.toFixed(2)}`,
    };
  }

  return {
    apply: true,
    summary,
  };
}
