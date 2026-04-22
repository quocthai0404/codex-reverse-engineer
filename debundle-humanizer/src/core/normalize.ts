export interface NormalizationResult {
  code: string;
  transforms: string[];
}

const SOURCE_MAP_TRAIL_PATTERN =
  /(?:\/\/[#@]\s*sourceMappingURL=[^\n]*|\/\*#\s*sourceMappingURL=[\s\S]*?\*\/)$/g;

function buildFragmentComment(fragment: string): string {
  const compact = fragment.replace(/\s+/g, " ").trim().replace(/\*\//g, "* /");
  const preview = compact.length > 140 ? `${compact.slice(0, 140)}...` : compact;
  return `/* debundle-humanizer: stripped broken leading import fragment: ${preview} */\n`;
}

function stripLeadingBrokenImportFragment(code: string): NormalizationResult {
  const leadingTrimmed = code.trimStart();
  const semicolonIndex = leadingTrimmed.indexOf(";");
  const firstChunk = semicolonIndex === -1 ? leadingTrimmed : leadingTrimmed.slice(0, semicolonIndex + 1);

  if (
    !leadingTrimmed.startsWith("import") &&
    !leadingTrimmed.startsWith("const") &&
    !leadingTrimmed.startsWith("let") &&
    !leadingTrimmed.startsWith("var") &&
    !leadingTrimmed.startsWith("function") &&
    !leadingTrimmed.startsWith("(") &&
    firstChunk.includes("}from")
  ) {
    const rawIndex = code.indexOf(firstChunk);
    if (rawIndex !== -1) {
      return {
        code: `${buildFragmentComment(firstChunk)}${code.slice(rawIndex + firstChunk.length)}`,
        transforms: ["strip_leading_import_fragment"],
      };
    }
  }

  return {
    code,
    transforms: [],
  };
}

export function stripSourceMapArtifacts(code: string): NormalizationResult {
  const transforms: string[] = [];
  let normalized = code;

  const leadingFix = stripLeadingBrokenImportFragment(normalized);
  normalized = leadingFix.code;
  transforms.push(...leadingFix.transforms);

  if (/sourceMappingURL=/.test(normalized)) {
    const stripped = normalized.replace(SOURCE_MAP_TRAIL_PATTERN, "");
    if (stripped !== normalized) {
      normalized = stripped;
      transforms.push("strip_source_mapping_url");
    } else {
      const lastIndex = normalized.lastIndexOf("//# sourceMappingURL=");
      if (lastIndex !== -1) {
        normalized = normalized.slice(0, lastIndex);
        transforms.push("strip_malformed_source_mapping_url_tail");
      }
    }
  }

  if (!normalized.endsWith("\n")) {
    normalized = `${normalized}\n`;
    transforms.push("ensure_trailing_newline");
  }

  return {
    code: normalized,
    transforms,
  };
}
