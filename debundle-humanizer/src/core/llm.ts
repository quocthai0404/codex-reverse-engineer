import path from "node:path";
import { promises as fs } from "node:fs";
import type { LlmChunk, LlmOptions, LlmResponse } from "./types.js";
import { canSpendBudget, estimateTokens, spendBudget } from "./budget.js";
import { ensureDir, sanitizeFileComponent } from "./utils.js";

const PROMPT_VERSION = 1;

function cacheFilePath(runDir: string, cacheKey: string): string {
  return path.join(runDir, "llm-cache", `${sanitizeFileComponent(cacheKey)}.json`);
}

async function readWslHostIp(): Promise<string | null> {
  try {
    const resolv = await fs.readFile("/etc/resolv.conf", "utf8");
    const match = resolv.match(/^nameserver\s+([^\s]+)$/m);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

async function resolveReachableBaseUrl(baseUrl: string): Promise<string> {
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return baseUrl;
  }

  if (!["localhost", "127.0.0.1"].includes(url.hostname)) {
    return baseUrl;
  }

  try {
    const modelsUrl = new URL("models", url.href.endsWith("/") ? url.href : `${url.href}/`);
    await fetch(modelsUrl, { method: "GET" });
    return baseUrl;
  } catch {
    // Fall through to WSL host IP retry.
  }

  const hostIp = await readWslHostIp();
  if (!hostIp) {
    return baseUrl;
  }

  url.hostname = hostIp;
  return url.toString().replace(/\/$/, "");
}

function getApiKey(options: LlmOptions): string | undefined {
  if (!options.apiKeyEnv) {
    return undefined;
  }
  return process.env[options.apiKeyEnv];
}

export function isLlmEnabled(options: LlmOptions): boolean {
  return !options.deterministicOnly && Boolean(options.baseUrl && options.model);
}

function buildPrompt(chunk: LlmChunk): string {
  return JSON.stringify(
    {
      prompt_version: PROMPT_VERSION,
      task: "Summarize the module and rename minified bindings with conservative confidence.",
      file: chunk.fileRelativePath,
      scope_id: chunk.scopeId,
      profile_hints: chunk.profileHints,
      module_summary_hint: chunk.moduleSummaryHint,
      interesting_strings: chunk.interestingStrings.slice(0, 30),
      dossiers: chunk.dossiers,
      output_shape: {
        module_summary: "string",
        renames: [
          {
            bindingId: "string",
            oldName: "string",
            newName: "string",
            reason: "string",
            confidence: 0.0,
          },
        ],
        notes: ["string"],
      },
    },
    null,
    2,
  );
}

function parseResponseText(text: string): LlmResponse {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  const jsonText = start !== -1 && end !== -1 ? text.slice(start, end + 1) : text;
  const parsed = JSON.parse(jsonText) as Partial<LlmResponse>;

  return {
    module_summary: typeof parsed.module_summary === "string" ? parsed.module_summary : "",
    renames: Array.isArray(parsed.renames) ? parsed.renames : [],
    notes: Array.isArray(parsed.notes) ? parsed.notes.filter((entry): entry is string => typeof entry === "string") : [],
  };
}

export async function resolveLlmChunk(
  runDir: string,
  chunk: LlmChunk,
  options: LlmOptions,
): Promise<{ response: LlmResponse | null; status: "cached" | "called" | "skipped" }> {
  const filePath = cacheFilePath(runDir, chunk.cacheKey);

  try {
    const cached = await fs.readFile(filePath, "utf8");
    return {
      response: JSON.parse(cached) as LlmResponse,
      status: "cached",
    };
  } catch {
    // Cache miss.
  }

  if (!isLlmEnabled(options)) {
    return {
      response: null,
      status: "skipped",
    };
  }

  const prompt = buildPrompt(chunk);
  const estimatedTokens = estimateTokens(prompt);
  if (!canSpendBudget(options.budget, estimatedTokens)) {
    return {
      response: null,
      status: "skipped",
    };
  }

  const apiKey = getApiKey(options);
  if (options.apiKeyEnv && !apiKey) {
    throw new Error(`Missing API key in environment variable ${options.apiKeyEnv}`);
  }
  const baseUrl = await resolveReachableBaseUrl(options.baseUrl!);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: options.model,
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You rename minified JavaScript bundle bindings conservatively. Respond with strict JSON only. Never invent APIs.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`LLM request failed: ${response.status} ${response.statusText}`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string | Array<{ text?: string; type?: string }> } }>;
  };
  const content = payload.choices?.[0]?.message?.content;
  const text =
    typeof content === "string" ?
      content :
    Array.isArray(content) ?
      content.map((entry) => entry.text ?? "").join("\n") :
      "";

  const parsed = parseResponseText(text);
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
  spendBudget(options.budget, estimatedTokens + estimateTokens(text));

  return {
    response: parsed,
    status: "called",
  };
}
