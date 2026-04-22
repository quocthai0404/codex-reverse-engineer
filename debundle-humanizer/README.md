# debundle-humanizer

`debundle-humanizer` turns large built JavaScript bundle folders into a much more readable workspace.

V1 goals:

- walk a bundle folder and inventory JavaScript files
- normalize malformed sourcemap tails
- attempt deterministic cleanup with parser fallback and optional `webcrack`
- extract semantic hints and candidate rename targets
- call an OpenAI-compatible backend for summaries and rename suggestions
- apply only validated renames
- write a mirrored `readable/` tree plus reports and resume state

## CLI

```bash
debundle scan <input>
debundle run <input> --out <output> --profile codex --model gpt-5.4-mini --base-url http://localhost:20128/api/v1 --api-key-env OPENAI_API_KEY --min-confidence 0.7
debundle resume <output>
```

Useful flags for LLM runs:

- `--report-only`: get summaries plus accepted/rejected rename proposals without rewriting identifiers
- `--min-confidence 0.7`: reject rename proposals below the confidence floor
- `--max-reject-rate-for-apply 0.35`: skip code mutation for files whose preview reject rate is too high
- `--min-accepted-renames-for-apply 1`: require at least this many accepted preview renames before writing renamed output

## 9Router / OpenAI-compatible examples

Deterministic-only pass:

```bash
debundle run ../app_asar_extract --out ./tmp/full-out --profile codex --deterministic-only
```

LLM-assisted pass through a local 9Router/OpenAI-compatible endpoint:

```bash
debundle run ../app_asar_extract/webview_selected \
  --out ./tmp/codex-out \
  --profile codex \
  --base-url http://localhost:20128/api/v1 \
  --model cx/gpt-5.3-codex-low \
  --min-confidence 0.7
```

Two-phase flow for large noisy bundles:

```bash
debundle run ../app_asar_extract/webview_selected \
  --out ./tmp/codex-report \
  --profile codex \
  --base-url http://localhost:20128/api/v1 \
  --model cx/gpt-5.3-codex-low \
  --min-confidence 0.7 \
  --report-only

debundle run ../app_asar_extract/webview_selected \
  --out ./tmp/codex-apply \
  --profile codex \
  --base-url http://localhost:20128/api/v1 \
  --model cx/gpt-5.3-codex-low \
  --min-confidence 0.7 \
  --max-reject-rate-for-apply 0.35 \
  --min-accepted-renames-for-apply 1
```

In the second pass, files that look too noisy after preview validation are marked `quality_skipped` instead of being renamed aggressively.

When running inside WSL, `http://localhost:...` is automatically retried against the Windows host IP from `/etc/resolv.conf` if the first probe fails. This makes local Windows-hosted 9Router endpoints usable from WSL without hardcoding the transient host IP.

## Notes

- V1 is CLI-only.
- V1 supports a generic core with a `codex` profile.
- If no AI backend is configured, deterministic stages still run and reports mark files as `llm_skipped`.
- `--api-key-env` is optional for OpenAI-compatible endpoints that do not require an Authorization header.
- `--min-confidence` defaults to `0.7`; proposals below that threshold are reported but not applied.
- `--max-reject-rate-for-apply` defaults to `0.35`; files above that preview rejection rate are left structurally cleaned but unrenamed.
- `--min-accepted-renames-for-apply` defaults to `1`; files with zero safe preview renames stay unmodified.
- Tiny scope chunks are coalesced before LLM calls to avoid one-request-per-binding on heavily minified files.
- If a file starts with a broken import fragment, the readable output keeps a short comment noting what was stripped.
- Rename application is intentionally conservative and rejects obvious role mismatches such as hook-like names on non-callable bindings or tuple/indexed values receiving scalar-looking names.
- `quality_skipped` means the model responded, preview validation ran, but the file failed the quality gate so only structural cleanup was written.
