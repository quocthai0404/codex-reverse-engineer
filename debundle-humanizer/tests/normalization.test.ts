import { describe, expect, it } from "vitest";
import { stripSourceMapArtifacts } from "../src/core/normalize.js";

describe("stripSourceMapArtifacts", () => {
  it("removes malformed sourceMappingURL tails and keeps parseable code", () => {
    const input = "const answer=42;\n//# sourceMappingURL=file.js.maplet e=re";
    const result = stripSourceMapArtifacts(input);

    expect(result.code).toBe("const answer=42;\n");
    expect(
      result.transforms.includes("strip_source_mapping_url") ||
      result.transforms.includes("strip_malformed_source_mapping_url_tail"),
    ).toBe(true);
  });

  it("strips a truncated leading import fragment so the rest of the file can parse", () => {
    const input = ' as e,r as t}from"./logger.js";import{Qr as n}from"./api.js";const value=1;';
    const result = stripSourceMapArtifacts(input);

    expect(result.code).toContain("stripped broken leading import fragment");
    expect(result.code).toContain('import{Qr as n}from"./api.js";');
    expect(result.transforms).toContain("strip_leading_import_fragment");
  });
});
