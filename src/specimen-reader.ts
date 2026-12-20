import '@github/clipboard-copy-element'
const root = document.querySelector<HTMLElement>('#sink')!
const byId = (id: string) => document.getElementById(id)
const article = root.querySelector('article')!
document.documentElement.classList.add('reading')
for (const pre of article.querySelectorAll('pre')) pre.tabIndex = 0
for (const heading of root.hasAttribute('data-heading-links')
  ? article.querySelectorAll('h2[id], h3[id], h4[id]')
  : []) {
  const row = document.createElement('div')
  row.className = 'heading-row'
  const copy = document.createElement('clipboard-copy')
  copy.setAttribute('value', location.origin + location.pathname + '#' + heading.id)
  copy.setAttribute('aria-label', 'Copy link to ' + heading.textContent?.trim())
  copy.textContent = '#'
  heading.before(row)
  row.append(heading, copy)
}
document.addEventListener('clipboard-copy', (e) => {
  const btn = e.target as HTMLElement
  const label = btn.textContent
  btn.textContent = '✓'
  setTimeout(() => (btn.textContent = label), 1300)
})
const progress = byId('progress')
if (progress) {
  const track = () => {
    progress.style.transform =
      'scaleX(' +
      Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) +
      ')'
  }
  track()
  window.addEventListener('scroll', track, { passive: true })
}
const selection = byId('selection')
if (selection) {
  document.addEventListener('selectionchange', () => {
    const s = getSelection()
    const text = s?.toString().trim()
    selection.hidden = !text || !article.contains(s?.anchorNode ?? null)
    if (text && !selection.hidden) {
      const excerpt = '“' + text + '” — ' + location.href
      selection.querySelector('clipboard-copy')!.setAttribute('value', excerpt)
      selection.querySelector('a')!.href = 'mailto:?body=' + encodeURIComponent(excerpt)
    }
  })
  selection.onmousedown = (e) => e.preventDefault()
}
const form = article.querySelector('#afterword form')
if (form)
  form.onsubmit = (e) => {
    e.preventDefault()
    form.querySelector('output')!.value = 'Preview complete. Nothing was sent.'
  }
const split = article.querySelector<HTMLInputElement>('.compare input')
if (split) split.oninput = () => split.parentElement!.style.setProperty('--split', split.value + '%')
