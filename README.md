# codex-reverse-engineer

Reverse-engineering workspace for the Codex desktop bundle, plus a CLI that rewrites selected built JavaScript modules into a more readable form.

## Included

- `app_asar_extract/webview_selected/`: selected original bundle modules extracted from `app.asar`
- `debundle-humanizer/`: TypeScript CLI for scan/normalize/deterministic cleanup/LLM-assisted rename
- `debundle-humanizer/tmp/codex-full-safe-apply/`: readable output and reports from the latest full safe-apply pass

## Excluded

Large binary artifacts and local snapshots are intentionally not committed:

- `app.asar`
- SQLite snapshots and logs
- backup folders
- `node_modules/`
- build output

## Useful paths

- readable code: `debundle-humanizer/tmp/codex-full-safe-apply/readable/`
- reports: `debundle-humanizer/tmp/codex-full-safe-apply/reports/README.md`
- tool entrypoint: `debundle-humanizer/src/cli.ts`

## Tool usage

```bash
cd debundle-humanizer
npm install
npm run build
npm run cli -- scan ../app_asar_extract/webview_selected
npm run cli -- run ../app_asar_extract/webview_selected --out ./tmp/codex-out --profile codex --deterministic-only
```

For LLM-assisted runs against a local OpenAI-compatible endpoint such as 9Router:

```bash
cd debundle-humanizer
npm run cli -- run ../app_asar_extract/webview_selected \
  --out ./tmp/codex-out \
  --profile codex \
  --base-url http://localhost:20128/api/v1 \
  --model cx/gpt-5.3-codex-low \
  --min-confidence 0.7
```
