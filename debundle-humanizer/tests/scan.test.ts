import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { scanInputDirectory } from "../src/core/scan.js";

describe("scanInputDirectory", () => {
  const tempDirs: string[] = [];

  afterEach(async () => {
    for (const dir of tempDirs) {
      await fs.rm(dir, { recursive: true, force: true });
    }
    tempDirs.length = 0;
  });

  it("captures parser status and import graph", async () => {
    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "debundle-scan-"));
    tempDirs.push(tempRoot);

    await fs.writeFile(
      path.join(tempRoot, "sample.js"),
      ' as e}from"./broken.js";import { foo } from "./dep.js";const lib=require("./cjs.js");',
      "utf8",
    );

    const result = await scanInputDirectory(tempRoot);
    expect(result.javaScriptFiles).toBe(1);
    expect(result.files[0]?.parserUsed).toBe("babel");
    expect(result.files[0]?.parseStatus).toBe("parsed");
    expect(result.files[0]?.importSources).toEqual(expect.arrayContaining(["./dep.js", "./cjs.js"]));
  });
});
