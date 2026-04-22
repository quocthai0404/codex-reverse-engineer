import type { ProfileHints, ProfileName } from "./types.js";
import { buildCodexProfileHints } from "../profiles/codex.js";

export function buildProfileHints(profile: ProfileName, code: string, interestingStrings: string[]): ProfileHints {
  if (profile === "codex") {
    return buildCodexProfileHints(code, interestingStrings);
  }

  return {
    summaryHints: [],
    renameHints: [],
  };
}
