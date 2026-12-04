/*
  Exports the printable resume page to public/resume.pdf.

  Run the dev server first (`bun run dev`), then `npm run resume:pdf`.

  The browser's --print-to-pdf flag aborts on this SPA in both headless modes,
  so this drives the DevTools protocol instead: open the page, wait for React
  to paint, switch to print media (so the @media print rules apply) and call
  Page.printToPDF. No npm package is needed.

  Chrome is not installed on this machine; Edge is. Override with EDGE_PATH.
*/
import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const BROWSER = process.env.EDGE_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const URL = process.argv[2] ?? 'http://127.0.0.1:5305/portfolio-/resume'
const OUT = 'public/resume.pdf'
// A fresh port and profile each run: a reused profile makes the browser hand the
// launch to an already-running instance, and then the debugging target is not
// the one we attached to.
const PORT = Number(process.env.PDF_DEBUG_PORT ?? 9400 + Math.floor(Math.random() * 300))
const PROFILE = `C:/Temp/resume-pdf-${Date.now()}`

const browser = spawn(
  BROWSER,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
)

async function endpoint() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`)
      if (r.ok) return await r.json()
    } catch {}
    await sleep(250)
  }
  throw new Error('browser did not expose a debugging port')
}

let ws
try {
  const info = await endpoint()
  ws = new WebSocket(info.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
  })

  let id = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id)
      pending.delete(m.id)
      m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result)
    }
  })
  const send = (method, params = {}, sessionId) => {
    const mid = ++id
    const payload = { id: mid, method, params }
    if (sessionId) payload.sessionId = sessionId
    ws.send(JSON.stringify(payload))
    return new Promise((resolve, reject) => pending.set(mid, { resolve, reject }))
  }

  if (process.env.PDF_DEBUG) console.log(`debugging port ${PORT}, profile ${PROFILE}`)
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  if (process.env.PDF_DEBUG) console.log('target', targetId)
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  if (process.env.PDF_DEBUG) console.log('session', sessionId)
  await send('Page.enable', {}, sessionId)
  await send('Runtime.enable', {}, sessionId)
  await send('Page.navigate', { url: URL }, sessionId)
  console.log(`Opened ${URL}`)

  // The dev server serves the module graph one file at a time, which is slow
  // enough that printing on a fixed timer captures an empty page. Wait for the
  // rendered document instead.
  let text = 0
  for (let i = 0; i < 80; i++) {
    const { result } = await send('Runtime.evaluate', { expression: "document.querySelector('h1') ? document.body.innerText.replace(/\\s+/g,' ').trim().length : 0", returnByValue: true }, sessionId)
    text = result.value ?? 0
    if (text > 500) break
    await sleep(500)
  }
  if (text <= 500) throw new Error('the resume page did not render; refusing to write an empty PDF')
  await sleep(1200)

  await send('Emulation.setEmulatedMedia', { media: 'print' }, sessionId)
  await sleep(400)

  console.log(`Rendered ${text} characters of resume text`)

  const { data } = await send(
    'Page.printToPDF',
    {
      printBackground: true,
      preferCSSPageSize: true,
      paperWidth: 8.27,
      paperHeight: 11.69,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
    },
    sessionId,
  )
  const pdf = Buffer.from(data, 'base64')
  writeFileSync(OUT, pdf)
  console.log(`Wrote ${OUT} (${Math.round(pdf.length / 1024)} KB) from ${URL}`)

  await send('Target.closeTarget', { targetId })
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  ws?.close()
  browser.kill()
}
