# G-Beauty Production

Standalone production prototype for **G-Beauty Viễn Triều, Nha Trang**. This repository contains the G-Beauty product only — no commercial-proposal, case-study or SYNTUM content.

**Current baseline:** client landing + Mini App + demo admin are migrated to the standalone production repository.

## Product surfaces
- `/` — G-Beauty client landing
- `/miniapp/` — mobile-first Mini App demo
- `/admin/` — local demo admin
- RU / EN / VI with browser-language detection and persistence
- service catalog, booking flow, local demo requests, AI consultant demo

## Stack
Next.js 16 + React 19 + strict TypeScript. The app is intentionally exported statically because the current prototype has no server-side requirements. Cloudflare deployment uses Workers Static Assets (`out/`).

## Quality gates
```bash
npm install --no-audit --no-fund
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

E2E profiles: Chromium, Firefox, WebKit, iPhone 15 and Pixel 7. Real-device Safari/Android testing remains a separate release gate.

## Cloudflare
`wrangler.jsonc` deploys `out/` as Workers Static Assets. GitHub Actions deploys only after the CI workflow succeeds. Repository secrets required for Actions deployment:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

No secrets belong in the repository.

## Data status
Contact/address and source imagery are adapted from the existing G-Beauty prototype. Before a real client launch, re-confirm specialist roster, prices/availability, approved media, booking destination and Telegram integration.


<!-- viiversion-case-library -->
## Portfolio case

[Product purpose, user journey and engineering evidence](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/g-beauty.md) · [All VIIVERSION cases](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/README.md)
