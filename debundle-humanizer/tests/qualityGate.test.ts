import { describe, expect, it } from "vitest";
import { computeRenameQualitySummary, shouldApplyRenamePreview } from "../src/core/qualityGate.js";
import type { RenameProposal } from "../src/core/types.js";

function proposal(oldName: string, newName: string, reason: string): RenameProposal {
  return {
    oldName,
    newName,
    reason,
    confidence: 0.9,
  };
}

describe("qualityGate", () => {
  it("computes rename quality summary buckets", () => {
    const accepted = [
      proposal("e", "requestAppServer", "callable action factory"),
      proposal("r", "resultValue", "clear local result"),
    ];
    const rejected = [
      proposal("t", "useBrokenThing", "hook_name_non_function"),
      proposal("n", "renameMeLater", "low_confidence<0.7"),
      proposal("c", "outer", "collision"),
    ];

    const summary = computeRenameQualitySummary(accepted, rejected);

    expect(summary.accepted).toBe(2);
    expect(summary.rejected).toBe(3);
    expect(summary.total).toBe(5);
    expect(summary.rejectRate).toBeCloseTo(0.6);
    expect(summary.mismatchCount).toBe(2);
    expect(summary.lowConfidenceCount).toBe(1);
  });

  it("allows apply when reject rate stays within threshold", () => {
    const decision = shouldApplyRenamePreview(
      [proposal("e", "requestAppServer", "callable action factory")],
      [proposal("n", "renameMeLater", "low_confidence<0.7")],
      {
        maxRejectRateForApply: 0.5,
        minAcceptedRenamesForApply: 1,
      },
    );

    expect(decision.apply).toBe(true);
    expect(decision.reason).toBeUndefined();
  });

  it("skips apply when reject rate exceeds threshold", () => {
    const decision = shouldApplyRenamePreview(
      [proposal("e", "requestAppServer", "callable action factory")],
      [
        proposal("t", "useBrokenThing", "hook_name_non_function"),
        proposal("n", "renameMeLater", "low_confidence<0.7"),
      ],
      {
        maxRejectRateForApply: 0.35,
        minAcceptedRenamesForApply: 1,
      },
    );

    expect(decision.apply).toBe(false);
    expect(decision.reason).toContain("reject rate");
  });

  it("skips apply when accepted renames stay below minimum", () => {
    const decision = shouldApplyRenamePreview(
      [],
      [proposal("n", "renameMeLater", "low_confidence<0.7")],
      {
        maxRejectRateForApply: 0.35,
        minAcceptedRenamesForApply: 1,
      },
    );

    expect(decision.apply).toBe(false);
    expect(decision.reason).toContain("below minimum");
  });
});
