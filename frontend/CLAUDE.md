# CLAUDE.md — Cogflow Frontend Rules

## Project Context

**Cogflow** is an AI-powered adaptive learning platform: users upload PDFs/notes → chat with an AI tutor giving cited answers → take auto-generated quizzes → track weak-topic mastery.

Folder structure under `cogflow/`:
- `frontend/` — Next.js + TypeScript + Tailwind + shadcn/ui (built in phases)
- `backend/` — FastAPI + Python (later, not in scope)

## Always Do First

- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Frontend Boundaries & Data Integration

- **Strict Separation of Concerns:** You are responsible ONLY for the client-side UI and frontend structure. Do not attempt to write, simulate, or modify backend architecture, server routing, or database code.
- **API Contracts:** Assume all dynamic data will eventually come from external REST endpoints. Design UI components to cleanly consume and map structured JSON data.
- **Mock-First Approach:** While the backend is under development, populate the UI using a `public/mock-data.json` file that matches the agreed-upon data schema. Do not block UI development waiting for live endpoints.
- **Async UI States:** Every component that will eventually rely on external API data MUST include explicit, styled states for `loading` (skeletons matching the final content shape — not generic spinners), `error` (fetch failure banners with retry), and `empty` (0 results returned, with friendly icon + message).

## Reference Images

- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Images

Image priority:

1. Always check `brand_assets/` first.
2. If no image exists, fetch a relevant royalty-free image from Unsplash or Pexels using direct image URLs.
3. If internet images are unavailable, use `https://placehold.co/WIDTHxHEIGHT`.

Images should always match the context of the section (hero, product, team, etc).
Avoid blank placeholders when possible.

## Local Server

In `frontend/` (Next.js):

- `npm run dev` → `http://localhost:3000` (development)
- `npm run build && npm start` → production (USE THIS FOR SCREENSHOTS — see rules below)
- If a server is already running, do not start a second instance.

## Screenshot Workflow

### Tool generation

The first time a screenshot is needed, generate `screenshot.mjs` in the project root. **For Next.js targets, the script MUST be hardened** — a naive Puppeteer setup will hang and stack up Chrome instances (Next.js HMR keeps the WebSocket open, so `networkidle0` never resolves).

The generated `screenshot.mjs` must include:

1. **Singleton lockfile** at `.screenshot.lock` — refuse to run if active lock <60s old; remove if stale.
2. **`domcontentloaded` wait** (NOT `networkidle0`), then ~1500ms grace for hydration, then `await page.evaluate(() => document.fonts.ready)`.
3. **Memory-constrained Chrome flags:** `--no-sandbox`, `--disable-setuid-sandbox`, `--disable-dev-shm-usage`, `--disable-gpu`, `--disable-software-rasterizer`, `--disable-extensions`, `--disable-background-networking`, `--disable-background-timer-throttling`, `--disable-backgrounding-occluded-windows`, `--disable-renderer-backgrounding`, `--no-first-run`, `--no-default-browser-check`, `--mute-audio`, `--js-flags=--max-old-space-size=512`.
4. **`headless: 'new'`** mode.
5. **Viewport 1440×900**, `deviceScaleFactor: 1`.
6. **Request interception** aborting `media` resource type.
7. **Cleanup on every exit path** — `SIGINT`, `SIGTERM`, `uncaughtException`, normal exit — all release the lockfile.
8. **Filename:** `temporary screenshots/screenshot-N[-label].png`, auto-incrementing, sanitize label to `[a-z0-9-]`.
9. **Argv interface:** `node screenshot.mjs <url> [label]`, validate URL has `http(s)://` prefix.

### Hard limits when using the tool

- **One screenshot process at a time.** Tool enforces via `.screenshot.lock` and refuses if held.
- **Sequence commands, never background them.** Wait for each screenshot to complete before the next.
- **Maximum 3 screenshots per verification round.** After 3, ask the user.
- **For Next.js: use `npm run build && npm start`, NOT `npm run dev`** for screenshots. Dev HMR is unreliable for capture.
- **Never chain screenshots with `&&` to other long-running processes** in PowerShell.

### Required invocation

```
node screenshot.mjs http://localhost:3000 initial
# wait for exit, inspect PNG
node screenshot.mjs http://localhost:3000 fix-1
```

Forbidden:
```
node screenshot.mjs ... & node screenshot.mjs ...                # concurrent
sleep 5 && node screenshot.mjs ... && node screenshot.mjs ...    # chained
```

### Production server pattern (PowerShell)

```powershell
$serverJob = Start-Job -ScriptBlock { Set-Location "$using:PWD"; npm start }
Start-Sleep -Seconds 8
try { Invoke-WebRequest -Uri http://localhost:3000 -UseBasicParsing -TimeoutSec 5 | Out-Null; Write-Host "ready" } catch { Write-Host "not ready: $_"; throw }
node screenshot.mjs http://localhost:3000 <label>
Stop-Job -Job $serverJob
Remove-Job -Job $serverJob
```

### Failure handling

If `screenshot.mjs` exits non-zero or hangs:
1. **Stop. Do not retry automatically.**
2. Check `.screenshot.lock` — if present, the previous run died. Delete only after confirming no `node`/`chrome` process alive.
3. Report to user, wait for direction.

### Screenshot analysis

After capture, read the PNG with the Read tool and analyze directly. Be specific in deltas: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px". Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing.

## Output Defaults (Next.js / `frontend/`)

- Next.js 15 App Router, TypeScript strict, Tailwind, shadcn/ui.
- Component files in `src/components/<feature>/`. One component per file. Filename kebab-case → PascalCase export.
- Server Components by default. Add `'use client'` only when state/effects/event-handlers needed.
- Tailwind installed via framework — never via CDN.
- **No `any`. No `as unknown as X` escapes.** Every component prop typed via `interface` or `type`, not inline.
- Data fetching in page components or custom hooks in `src/hooks/`. Never in presentational components.
- shadcn primitives in `src/components/ui/`. Feature components in `src/components/<feature>/`. **Do not modify shadcn primitive files** beyond what CLI generates.
- Mock data fetched from `public/mock-data.json` via `src/lib/mock-api.ts`, structured so the URL can be swapped for a real endpoint later.

## Brand Assets

- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Anti-Generic Guardrails

- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Hard Rules

- Do not add sections, features, or content not in the spec for the current phase.
- Do not "improve" a reference design — match it.
- Do not stop after one screenshot pass.
- Do not use `transition-all`.
- Do not use default Tailwind blue/indigo as primary color.
- Do not write or attempt to manage backend code.
- Do not build data-dependent UI elements without accounting for their loading and error states.
- Do not use `any` in TypeScript.
- Do not add `"type": "module"` to a Next.js `package.json` — Next.js doesn't use it; adding it breaks config files.
- Do not use Turbopack — use stable webpack (`--no-turbopack` at scaffold).
- Do not generate a naive `screenshot.mjs` — match the hardened spec above.
- Do not commit `console.log` statements.

## Phase Discipline

- **Phase 1:** Scaffold + dashboard surface (chat view with mock messages + sidebar nav + activity/stats rail)
- **Phase 2:** Library page (document grid, upload dropzone, status badges, processing states)
- **Phase 3:** Chat detail page with full citation panel + source viewer
- **Phase 4:** Quiz list + attempt flow + topic mastery dashboard
- **Phase 5+:** Polish, backend integration, deployment

Do not build features outside the current phase's scope. Surface ideas as TODOs, don't sneak them in.
