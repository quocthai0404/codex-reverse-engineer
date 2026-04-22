import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { runPipeline, resumePipeline } from "../src/core/pipeline.js";
import { parseWithFallback } from "../src/core/parser.js";

async function copyFile(sourcePath: string, targetPath: string): Promise<void> {
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.copyFile(sourcePath, targetPath);
}

describe("runPipeline", () => {
  const tempDirs: string[] = [];

  afterEach(async () => {
    for (const dir of tempDirs) {
      await fs.rm(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 50 });
    }
    tempDirs.length = 0;
  });

  it("processes a real Codex subset and supports rerun + resume", async () => {
    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "debundle-humanizer-"));
    tempDirs.push(tempRoot);
    const inputDir = path.join(tempRoot, "input");
    const outputDir = path.join(tempRoot, "out");
    await fs.mkdir(inputDir, { recursive: true });

    const realFile = path.resolve(
      import.meta.dirname,
      "../../app_asar_extract/webview_selected/use-start-new-conversation-fcvTpDng.js",
    );
    await copyFile(realFile, path.join(inputDir, "subset", "use-start-new-conversation-fcvTpDng.js"));
    await fs.writeFile(
      path.join(inputDir, "broken-tail.js"),
      "const value=1;\n//# sourceMappingURL=broken-tail.js.mapvar e=re",
      "utf8",
    );

    const firstRun = await runPipeline({
      inputDir,
      outputDir,
      profile: "codex",
      deterministicOnly: true,
      maxConcurrency: 2,
    });
    expect(firstRun.reports.length).toBe(2);

    const readableFile = path.join(outputDir, "readable", "subset", "use-start-new-conversation-fcvTpDng.js");
    const readableBroken = path.join(outputDir, "readable", "broken-tail.js");
    expect(await fs.readFile(readableFile, "utf8")).toContain("startInSidebar");
    expect(await fs.readFile(readableBroken, "utf8")).toContain("const value = 1;");

    const parsedBroken = parseWithFallback(await fs.readFile(readableBroken, "utf8"));
    expect(parsedBroken.parserUsed).not.toBe("none");
    expect(firstRun.reports.some((report) => report.relativePath === "subset/use-start-new-conversation-fcvTpDng.js")).toBe(true);

    const secondRun = await runPipeline({
      inputDir,
      outputDir,
      profile: "codex",
      deterministicOnly: true,
      maxConcurrency: 2,
    });
    expect(secondRun.reports).toHaveLength(2);

    const resumed = await resumePipeline(outputDir);
    expect(resumed.reports).toHaveLength(2);

    const statePath = path.join(outputDir, ".debundle-run", "state.json");
    expect(JSON.parse(await fs.readFile(statePath, "utf8")).fileStates).toMatchObject({
      "broken-tail.js": expect.any(Object),
      "subset/use-start-new-conversation-fcvTpDng.js": expect.any(Object),
    });
  }, 30_000);
});
