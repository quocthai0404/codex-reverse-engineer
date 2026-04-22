import { describe, expect, it } from "vitest";
import { parseWithFallback } from "../src/core/parser.js";

describe("parseWithFallback", () => {
  it("parses minified CommonJS successfully", () => {
    const result = parseWithFallback("(()=>{var e=1;module.exports=e})();");
    expect(result.parserUsed).toBe("babel");
    expect(result.ast).not.toBeNull();
  });

  it("surfaces diagnostics from the fallback chain for malformed code", () => {
    const result = parseWithFallback("function broken(");
    expect(result.ast).toBeNull();
    expect(result.parserUsed).toBe("none");
    expect(result.errors.some((entry) => entry.startsWith("babel:"))).toBe(true);
    expect(result.errors.some((entry) => entry.startsWith("meriyah_"))).toBe(true);
    expect(result.errors.some((entry) => entry.startsWith("acorn:"))).toBe(true);
  });
});
