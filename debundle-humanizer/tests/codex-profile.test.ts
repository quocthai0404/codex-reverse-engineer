import { describe, expect, it } from "vitest";
import { buildCodexProfileHints } from "../src/profiles/codex.js";

describe("buildCodexProfileHints", () => {
  it("extracts codex-specific IPC and backend hints", () => {
    const result = buildCodexProfileHints(
      "const channel='codex_desktop:get-build-flavor'; const api='https://chatgpt.com/backend-api';",
      ["codex_desktop:get-build-flavor", "https://chatgpt.com/backend-api"],
    );

    expect(result.summaryHints.some((entry) => entry.includes("codex_desktop:"))).toBe(true);
    expect(result.summaryHints.some((entry) => entry.includes("backend-api"))).toBe(true);
    expect(result.renameHints.some((entry) => entry.includes("IPC"))).toBe(true);
  });
});
