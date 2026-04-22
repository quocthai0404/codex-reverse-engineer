import type { ProfileHints } from "../core/types.js";
import { unique } from "../core/utils.js";

const CODEX_HINT_PATTERNS = [
  "codex_desktop:",
  "backend-api",
  "start-conversation",
  "projectless",
  "workspaceRoots",
  "thread",
  "conversation",
] as const;

export function buildCodexProfileHints(code: string, interestingStrings: string[]): ProfileHints {
  const hits = CODEX_HINT_PATTERNS.filter((pattern) => code.includes(pattern));
  const strings = interestingStrings.filter((value) =>
    value.includes("codex_desktop:") || value.includes("backend-api") || value.includes("conversation"),
  );

  return {
    summaryHints: unique([
      ...hits.map((value) => `Detected Codex pattern: ${value}`),
      ...strings.map((value) => `Interesting Codex string: ${value}`),
    ]),
    renameHints: unique([
      "Prefer names that clarify IPC channels, conversations, threads, workspace roots, and request helpers.",
      "Do not rename stable exported API names or string-based protocol markers.",
    ]),
  };
}
