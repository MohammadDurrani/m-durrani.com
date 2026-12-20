// Regenerate the local plates, PDF and Mermaid SVG with Node and Playwright.
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
const save = (name, data) => writeFile(new URL('../public/sink/' + name, import.meta.url), data)
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
for (const [name, sky, light, moon, count] of [
  ['dusk', '#8e553c', '#ffce89', 260, 42],
  ['night', '#282837', '#f1c68a', 600, 40],
  ['dawn', '#6c675c', '#ffe2a6', 900, 37],
]) {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".83" stop-color="${light}"/></linearGradient>
 <pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#221617" opacity=".24"/></pattern></defs>
 <path fill="url(#sky)" d="M0 0h1200v600H0z"/><circle cx="${moon}" cy="197" r="105" fill="${light}"/>
 ${repeat(3, (i) => `<path fill="#241d20" opacity="${0.32 + i * 0.21}" d="M0 500V${260 + i * 60} ${repeat(32, (j) => 'L' + j * 40 + ' ' + Math.round(245 + i * 60 + 50 * Math.sin(j * 0.41 + i) + 16 * Math.cos(j * 1.4 + i)))}V500Z"/>`)}
 <path fill="#151318" d="M0 425h1200v175H0z"/>
 ${repeat(5, (i) => `<g transform="translate(${i * 280 - 95} 365)"><rect width="275" height="76" rx="9" fill="#22191a"/><path d="M0 51h275" stroke="#bb7954" stroke-width="4"/>${repeat(10, (j) => `<rect x="${12 + j * 26}" y="15" width="17" height="23" rx="2" fill="${light}" opacity="${(i + j + count) % 4 ? 0.91 : 0.17}"/>`)}</g>`)}
 <path stroke="#c18e67" d="M0 469h1200M0 480h1200M0 570h1200"/><path fill="#120f11" d="M0 0h1200v28H0zM0 28h345l-162 95v362h-21V123L0 28M1200 28H855l162 95v362h21V123L1200 28"/>
 <path stroke="#181315" stroke-width="6" d="M760 0v110M930 0v110"/>
 <rect x="715" y="96" width="260" height="126" fill="#191517" stroke="#b88a63" stroke-width="3"/>
 <text x="735" y="142" font-family="monospace" font-size="22" fill="${light}">NORTH<tspan x="735" dy="37">SEATS</tspan><tspan x="849" dy="0" font-size="76">${count}</tspan></text>
 <path fill="url(#lines)" d="M0 0h1200v600H0z"/></svg>`
  await save(name + '.svg', art)
}
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {})
try {
  const page = await browser.newPage()
  await page.addScriptTag({ path: 'node_modules/mermaid/dist/mermaid.min.js' })
  const svg = await page.evaluate(async () => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      htmlLabels: false,
      themeVariables: {
        primaryColor: '#2b211a',
        primaryBorderColor: '#b48d61',
        primaryTextColor: '#f4ede3',
        lineColor: '#f2b66d',
        fontFamily: 'Georgia',
      },
    })
    return (
      await mermaid.render(
        'relay',
        'flowchart LR\n A[Ticket desk] --> B{Fresh?}\n B -->|Yes| C[Show count]\n B -->|No| D[Show time]',
      )
    ).svg
  })
  await save('relay.svg', svg)
  await page.setContent(
    '<main style="padding:60px;font:24px Georgia"><small>NORTH LINE &nbsp; / &nbsp; FIELD NOTE 06</small><hr><h1>Platform two</h1><p>22:00 — 42 seats<br>22:03 — 40 seats<br>22:06 — 37 seats</p><p>After two minutes, replace the count with the time of the last report.</p><hr>Fictional specimen · December 2026</main>',
  )
  await save('ledger.pdf', await page.pdf({ format: 'A5' }))
} finally {
  await browser.close()
}
