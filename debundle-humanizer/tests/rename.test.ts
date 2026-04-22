import { describe, expect, it } from "vitest";
import { parseWithFallback } from "../src/core/parser.js";
import { extractSemantics } from "../src/core/semantic.js";
import { applyValidatedRenames } from "../src/core/rename.js";

describe("applyValidatedRenames", () => {
  it("applies safe renames and rejects collisions", async () => {
    const parsed = parseWithFallback("function outer(e){const r=e+1;return r;}");
    if (!parsed.ast) {
      throw new Error("expected babel parse");
    }

    const semantics = extractSemantics(parsed);
    const resultBinding = semantics.candidates.find((candidate) => candidate.name === "r");
    if (!resultBinding) {
      throw new Error("expected candidate binding");
    }

    const result = await applyValidatedRenames(parsed, [
      {
        bindingId: resultBinding.id,
        oldName: "r",
        newName: "resultValue",
        reason: "call result style local",
        confidence: 0.92,
      },
      {
        bindingId: resultBinding.id,
        oldName: "r",
        newName: "e",
        reason: "should collide with existing param",
        confidence: 0.99,
      },
    ], { dossiers: semantics.candidates });

    expect(result.code).toContain("const resultValue = e + 1;");
    expect(result.accepted).toHaveLength(1);
    expect(result.rejected).toHaveLength(1);
    expect(result.rejected[0]?.reason).toContain("collision");
  });

  it("rejects proposals below the minimum confidence threshold", async () => {
    const parsed = parseWithFallback("function outer(e){const r=e+1;return r;}");
    if (!parsed.ast) {
      throw new Error("expected babel parse");
    }

    const semantics = extractSemantics(parsed);
    const resultBinding = semantics.candidates.find((candidate) => candidate.name === "r");
    if (!resultBinding) {
      throw new Error("expected candidate binding");
    }

    const result = await applyValidatedRenames(
      parsed,
      [
        {
          bindingId: resultBinding.id,
          oldName: "r",
          newName: "resultValue",
          reason: "low confidence sample",
          confidence: 0.49,
        },
      ],
      { dossiers: semantics.candidates, minConfidence: 0.7 },
    );

    expect(result.code).toContain("const r = e + 1;");
    expect(result.accepted).toHaveLength(0);
    expect(result.rejected).toHaveLength(1);
    expect(result.rejected[0]?.reason).toContain("low_confidence<0.7");
  });

  it("rejects tuple-like indexed values that receive non-tuple names", async () => {
    const parsed = parseWithFallback("function outer(e){const t=[e,e+1];return t[0]+t[1];}");
    if (!parsed.ast) {
      throw new Error("expected babel parse");
    }

    const semantics = extractSemantics(parsed);
    const tupleBinding = semantics.candidates.find((candidate) => candidate.name === "t");
    if (!tupleBinding) {
      throw new Error("expected tuple binding");
    }

    const result = await applyValidatedRenames(
      parsed,
      [
        {
          bindingId: tupleBinding.id,
          oldName: "t",
          newName: "permissionsMode",
          reason: "bad semantic guess",
          confidence: 0.99,
        },
      ],
      { dossiers: semantics.candidates, minConfidence: 0.7 },
    );

    expect(result.code).toContain("const t = [e, e + 1];");
    expect(result.accepted).toHaveLength(0);
    expect(result.rejected).toHaveLength(1);
    expect(result.rejected[0]?.reason).toContain("indexed_value_non_tuple_name");
  });

  it("supports report-only validation without mutating code", async () => {
    const parsed = parseWithFallback("function outer(e){const r=e+1;return r;}");
    if (!parsed.ast) {
      throw new Error("expected babel parse");
    }

    const semantics = extractSemantics(parsed);
    const resultBinding = semantics.candidates.find((candidate) => candidate.name === "r");
    if (!resultBinding) {
      throw new Error("expected candidate binding");
    }

    const result = await applyValidatedRenames(
      parsed,
      [
        {
          bindingId: resultBinding.id,
          oldName: "r",
          newName: "resultValue",
          reason: "dry run sample",
          confidence: 0.95,
        },
      ],
      { dossiers: semantics.candidates, minConfidence: 0.7, reportOnly: true },
    );

    expect(result.code).toContain("const r = e + 1;");
    expect(result.code).not.toContain("const resultValue = e + 1;");
    expect(result.accepted).toHaveLength(1);
    expect(result.rejected).toHaveLength(0);
  });
});
