import { existsSync, readFileSync, writeFileSync, unlinkSync, readdirSync, mkdirSync } from 'fs'
import puppeteer from 'puppeteer'

const LOCK_FILE = '.screenshot.lock'
const STALE_MS = 60_000
const OUT_DIR = 'temporary screenshots'

// ── Argv validation ──────────────────────────────────────────────────────────
const [, , url, label] = process.argv
if (!url || !/^https?:\/\//.test(url)) {
  console.error('Usage: node screenshot.mjs <url> [label]')
  console.error('URL must start with http:// or https://')
  process.exit(1)
}

// ── Lockfile guard ───────────────────────────────────────────────────────────
if (existsSync(LOCK_FILE)) {
  const ts = parseInt(readFileSync(LOCK_FILE, 'utf8'), 10)
  if (!isNaN(ts) && Date.now() - ts < STALE_MS) {
    console.error(`Screenshot already running (lock is ${Math.round((Date.now() - ts) / 1000)}s old, < 60s). Aborting.`)
    process.exit(1)
  }
  console.warn('Stale lock found — removing and continuing.')
  unlinkSync(LOCK_FILE)
}
writeFileSync(LOCK_FILE, String(Date.now()), 'utf8')

// ── Output filename ──────────────────────────────────────────────────────────
mkdirSync(OUT_DIR, { recursive: true })
const existing = readdirSync(OUT_DIR).filter((f) => /^screenshot-\d/.test(f))
const n = existing.length + 1
const safeLabel = label ? `-${label.replace(/[^a-z0-9]/gi, '-').toLowerCase()}` : ''
const outPath = `${OUT_DIR}/screenshot-${n}${safeLabel}.png`

// ── Browser instance (shared across cleanup handlers) ────────────────────────
let browser = null

// ── Cleanup ───────────────────────────────────────────────────────────────────
function cleanup() {
  try {
    if (existsSync(LOCK_FILE)) unlinkSync(LOCK_FILE)
  } catch {
    // ignore
  }
}

async function cleanupAsync() {
  cleanup()
  if (browser) {
    try { await browser.close() } catch { /* ignore */ }
  }
}

process.on('SIGINT', async () => { await cleanupAsync(); process.exit(130) })
process.on('SIGTERM', async () => { await cleanupAsync(); process.exit(143) })
process.on('uncaughtException', async (err) => {
  console.error('Uncaught exception:', err)
  await cleanupAsync()
  process.exit(1)
})
process.on('exit', cleanup) // sync — only removes lockfile

// ── Main ─────────────────────────────────────────────────────────────────────
try {
  browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--disable-software-rasterizer',
      '--disable-extensions',
      '--disable-background-networking',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--no-first-run',
      '--no-default-browser-check',
      '--mute-audio',
      '--js-flags=--max-old-space-size=512',
    ],
  })

  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })

  // Abort media requests to save memory and avoid hangs
  await page.setRequestInterception(true)
  page.on('request', (req) => {
    if (req.resourceType() === 'media') {
      req.abort()
    } else {
      req.continue()
    }
  })

  console.log(`Navigating to ${url} …`)
  await page.goto(url, { waitUntil: 'domcontentloaded' })

  // Grace period for React hydration
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Wait for fonts to fully load
  await page.evaluate(() => document.fonts.ready)

  await page.screenshot({ path: outPath, fullPage: false })
  console.log(`Screenshot saved → ${outPath}`)

  await browser.close()
  browser = null
  cleanup()
} catch (err) {
  console.error('Screenshot failed:', err)
  await cleanupAsync()
  process.exit(1)
}
