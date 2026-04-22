import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";
import http from "node:http";
import { afterEach, describe, expect, it, vi } from "vitest";
import { isLlmEnabled, resolveLlmChunk } from "../src/core/llm.js";

describe("isLlmEnabled", () => {
  const tempDirs: string[] = [];

  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    for (const dir of tempDirs) {
      await fs.rm(dir, { recursive: true, force: true });
    }
    tempDirs.length = 0;
  });

  it("allows OpenAI-compatible endpoints without an api key env", () => {
    expect(
      isLlmEnabled({
        baseUrl: "http://localhost:20128/api/v1",
        model: "gpt-5.4-mini",
        deterministicOnly: false,
      }),
    ).toBe(true);
  });

  it("disables llm mode in deterministic-only runs", () => {
    expect(
      isLlmEnabled({
        baseUrl: "http://localhost:20128/api/v1",
        model: "gpt-5.4-mini",
        deterministicOnly: true,
      }),
    ).toBe(false);
  });

  it("can call a local OpenAI-compatible endpoint and cache the result without auth", async () => {
    let authHeader: string | undefined;
    const server = http.createServer((request, response) => {
      authHeader = request.headers.authorization;
      if (request.method !== "POST" || request.url !== "/chat/completions") {
        response.statusCode = 404;
        response.end();
        return;
      }

      response.setHeader("Content-Type", "application/json");
      response.end(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  module_summary: "module does navigation work",
                  renames: [
                    {
                      bindingId: "e@1:1",
                      oldName: "e",
                      newName: "navigationState",
                      reason: "used as route state",
                      confidence: 0.92,
                    },
                  ],
                  notes: ["stubbed"],
                }),
              },
            },
          ],
        }),
      );
    });

    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
    const address = server.address();
    if (!address || typeof address === "string") {
      throw new Error("expected tcp server address");
    }

    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "debundle-llm-"));
    tempDirs.push(tempRoot);

    try {
      const result = await resolveLlmChunk(
        tempRoot,
        {
          cacheKey: "cache-key",
          fileRelativePath: "sample.js",
          scopeId: "program:1",
          moduleSummaryHint: "navigation helper",
          interestingStrings: ["navigate-to-route"],
          dossiers: [
            {
              id: "e@1:1",
              name: "e",
              kind: "param",
              scopeId: "program:1",
              scopeType: "Program",
              loc: "1:1",
              references: 3,
              roleHints: ["function_param"],
              literalHints: [],
              memberHints: ["path"],
              exportStable: false,
            },
          ],
          profileHints: ["Prefer route-oriented names."],
        },
        {
          baseUrl: `http://127.0.0.1:${address.port}`,
          model: "test-model",
          deterministicOnly: false,
        },
      );

      expect(result.status).toBe("called");
      expect(result.response?.module_summary).toContain("navigation");
      expect(result.response?.renames[0]?.newName).toBe("navigationState");
      expect(authHeader).toBeUndefined();

      const cached = await resolveLlmChunk(
        tempRoot,
        {
          cacheKey: "cache-key",
          fileRelativePath: "sample.js",
          scopeId: "program:1",
          moduleSummaryHint: "navigation helper",
          interestingStrings: ["navigate-to-route"],
          dossiers: [],
          profileHints: [],
        },
        {
          baseUrl: `http://127.0.0.1:${address.port}`,
          model: "test-model",
          deterministicOnly: false,
        },
      );
      expect(cached.status).toBe("cached");
    } finally {
      await new Promise<void>((resolve, reject) =>
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }
          resolve();
        }),
      );
    }
  });

  it("falls back from localhost to the WSL host IP when needed", async () => {
    const server = http.createServer((request, response) => {
      response.setHeader("Content-Type", "application/json");
      response.end(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  module_summary: "fallback works",
                  renames: [],
                  notes: [],
                }),
              },
            },
          ],
        }),
      );
    });

    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
    const address = server.address();
    if (!address || typeof address === "string") {
      throw new Error("expected tcp server address");
    }

    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "debundle-llm-fallback-"));
    tempDirs.push(tempRoot);

    const originalReadFile = fs.readFile.bind(fs);
    const originalFetch = global.fetch;

    vi.spyOn(fs, "readFile").mockImplementation(async (filePath, options) => {
      if (filePath === "/etc/resolv.conf") {
        return "nameserver 127.0.0.1\n" as Awaited<ReturnType<typeof fs.readFile>>;
      }
      return originalReadFile(filePath as never, options as never) as never;
    });

    vi.stubGlobal("fetch", (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      if (url.startsWith("http://localhost:")) {
        throw new Error("connect ECONNREFUSED");
      }
      return originalFetch(input as never, init as never);
    }) as typeof fetch);

    try {
      const result = await resolveLlmChunk(
        tempRoot,
        {
          cacheKey: "fallback-key",
          fileRelativePath: "sample.js",
          scopeId: "program:1",
          moduleSummaryHint: "fallback",
          interestingStrings: [],
          dossiers: [],
          profileHints: [],
        },
        {
          baseUrl: `http://localhost:${address.port}`,
          model: "test-model",
          deterministicOnly: false,
        },
      );

      expect(result.status).toBe("called");
      expect(result.response?.module_summary).toBe("fallback works");
    } finally {
      await new Promise<void>((resolve, reject) =>
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }
          resolve();
        }),
      );
    }
  });
});
