// Timed screenshots of a page in headless Chrome on the real GPU, over the DevTools protocol. Test tool only: not part of any site.
//
//   node shoot.mjs <url> <outPrefix> [--size 1440x900] [--at 1,5,15,40] [--do "<script>"] [--mobile] [--reduce] [--scale 1] [--no-gpu]
//
//   --at    seconds after navigation at which to save <outPrefix>-<t>s.png
//   --do    timed actions, ';' separated, each "<t>:<kind>:<arg>":
//             3:move:700,400    4:click:700,400    5:drag:200,300,900,500    6:wheel:0,600 (deltaX,deltaY at centre)
//             7:key:Enter       8:eval:window.scrollTo(0,900)
//   Prints one JSON line: { shots, errors, failed, fps, renderer }. Exit code 1 when the page threw or logged an error.
import { spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync, mkdirSync, rmdirSync, statSync, readFileSync } from 'node:fs'
import { tmpdir, freemem } from 'node:os'
import { join } from 'node:path'

const [url, out, ...rest] = process.argv.slice(2)
if (!url || !out) { console.error('usage: node shoot.mjs <url> <outPrefix> [--size WxH] [--at s,s] [--do script] [--mobile] [--reduce] [--scale n] [--no-gpu]'); process.exit(2) }
const opt = (k, d) => { const i = rest.indexOf('--' + k); return i < 0 ? d : rest[i + 1] }
const flag = k => rest.includes('--' + k)
const mobile = flag('mobile')
const [w, h] = opt('size', mobile ? '375x812' : '1440x900').split('x').map(Number)
const events = [
  ...opt('at', '2').split(',').map(t => ({ t: +t, kind: 'shot' })),
  ...opt('do', '').split(';').filter(Boolean).map(s => { const [t, kind, ...a] = s.split(':'); return { t: +t, kind, arg: a.join(':') } }),
].sort((a, b) => a.t - b.t)

// At most 3 of these browsers at once on this machine, or 6 while more than 8 GB of memory is free: many agents share it, and it crashed once under the load. Take a slot, wait if none is free.
// Then wait (3 minutes at most) while less than 3 GB of memory is free.
const slotDir = i => join(tmpdir(), `shoot-slot-${i}`)
let slot = -1
while (slot < 0) {
  for (let i = 0; i < (freemem() > 8 * 2 ** 30 ? 6 : 3) && slot < 0; i++) {
    try { mkdirSync(slotDir(i)); slot = i } catch {
      try { if (Date.now() - statSync(slotDir(i)).mtimeMs > 15 * 60e3) rmdirSync(slotDir(i)) } catch {}   // left behind by a killed run
    }
  }
  if (slot < 0) await new Promise(r => setTimeout(r, 400))
}
process.on('exit', () => { try { rmdirSync(slotDir(slot)) } catch {} })
for (let i = 0; i < 90 && freemem() < 3 * 2 ** 30; i++) await new Promise(r => setTimeout(r, 2000))

const profile = mkdtempSync(join(tmpdir(), 'shoot-'))
const gpu = flag('no-gpu') ? [] : ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist']
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,   // port 0: Chrome picks a free one and writes it to DevToolsActivePort
  `--window-size=${w},${h}`,
  '--hide-scrollbars', '--no-first-run', '--disable-extensions', '--autoplay-policy=no-user-gesture-required', '--mute-audio', ...gpu, 'about:blank'], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))

let code = 0
try {
  let page
  for (let i = 0; i < 80 && !page; i++) {
    try {
      const port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]
      page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page')
    } catch { await sleep(250) }
  }
  if (!page) throw new Error('Chrome did not start')
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no })
  const errors = [], failed = [], waiting = new Map()
  let id = 0
  ws.onmessage = e => {
    const m = JSON.parse(e.data)
    if (m.id) return waiting.get(m.id)?.(m.result || {})
    const p = m.params
    if (m.method === 'Runtime.exceptionThrown') errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text)
    if (m.method === 'Runtime.consoleAPICalled' && p.type === 'error') errors.push(p.args.map(a => a.value ?? a.description).join(' '))
    if (m.method === 'Log.entryAdded' && p.entry.level === 'error') errors.push(`${p.entry.text} ${p.entry.url || ''}`)
    if (m.method === 'Network.loadingFailed' && !p.canceled) failed.push(p.errorText)
  }
  const send = (method, params = {}) => new Promise(ok => { waiting.set(++id, ok); ws.send(JSON.stringify({ id, method, params })) })
  const mouse = (type, x, y, more = {}) => send('Input.dispatchMouseEvent', { type, x, y, button: 'none', ...more })
  const held = { button: 'left', buttons: 1, clickCount: 1 }

  for (const m of ['Page.enable', 'Runtime.enable', 'Log.enable', 'Network.enable']) await send(m)
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: +opt('scale', 1), mobile })
  if (mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true })
  if (flag('reduce')) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await send('Page.navigate', { url })
  const t0 = Date.now(), shots = []

  for (const ev of events) {
    await sleep(Math.max(0, ev.t * 1000 - (Date.now() - t0)))
    const n = (ev.arg || '').split(',').map(Number)
    if (ev.kind === 'shot') {
      const file = `${out}-${ev.t}s.png`
      writeFileSync(file, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
      shots.push(file)
    } else if (ev.kind === 'move') await mouse('mouseMoved', n[0], n[1])
    else if (ev.kind === 'click') { await mouse('mouseMoved', n[0], n[1]); await mouse('mousePressed', n[0], n[1], held); await mouse('mouseReleased', n[0], n[1], held) }
    else if (ev.kind === 'drag') {
      await mouse('mouseMoved', n[0], n[1]); await mouse('mousePressed', n[0], n[1], held)
      for (let i = 1; i <= 20; i++) { await mouse('mouseMoved', n[0] + (n[2] - n[0]) * i / 20, n[1] + (n[3] - n[1]) * i / 20, { button: 'left', buttons: 1 }); await sleep(16) }
      await mouse('mouseReleased', n[2], n[3], held)
    } else if (ev.kind === 'wheel') await mouse('mouseWheel', w / 2, h / 2, { deltaX: n[0], deltaY: n[1] })
    else if (ev.kind === 'key') { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: ev.arg, code: ev.arg }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: ev.arg, code: ev.arg }) }
    else if (ev.kind === 'eval') await send('Runtime.evaluate', { expression: ev.arg, awaitPromise: true })
    else throw new Error(`unknown action kind "${ev.kind}"`)
  }

  const probe = await send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `new Promise(done => {
    let n = 0; const t = performance.now(); const tick = () => { n++; performance.now() - t < 2000 ? requestAnimationFrame(tick) : done({ fps: Math.round(n / 2), renderer: (() => {
      const gl = document.createElement('canvas').getContext('webgl2'); const x = gl && gl.getExtension('WEBGL_debug_renderer_info'); return gl ? gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) : 'no webgl2' })() }) }
    requestAnimationFrame(tick) })` })
  console.log(JSON.stringify({ shots, errors, failed, ...probe.result?.value }))
  if (errors.length) code = 1
  ws.close()
} catch (e) { console.error(String(e)); code = 1 } finally { chrome.kill() }
process.exit(code)
