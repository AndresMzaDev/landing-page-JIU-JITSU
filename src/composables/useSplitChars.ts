export function splitChars(el: HTMLElement, opts: { preserveWords?: boolean } = {}) {
  const preserveWords = opts.preserveWords ?? true
  const raw = el.textContent ?? ''
  el.textContent = ''
  el.setAttribute('aria-label', raw)

  const words = raw.split(/(\s+)/)
  const chars: HTMLElement[] = []

  for (const word of words) {
    if (/^\s+$/.test(word)) {
      el.appendChild(document.createTextNode(word))
      continue
    }
    const wordSpan = document.createElement('span')
    wordSpan.className = 'split-word-inline'
    wordSpan.style.display = 'inline-block'
    wordSpan.style.whiteSpace = preserveWords ? 'nowrap' : 'normal'
    for (const char of word) {
      const outer = document.createElement('span')
      outer.className = 'split-char-outer'
      outer.style.display = 'inline-block'
      outer.style.overflow = 'hidden'
      outer.style.verticalAlign = 'top'
      const inner = document.createElement('span')
      inner.className = 'split-char'
      inner.style.display = 'inline-block'
      inner.style.willChange = 'transform'
      inner.textContent = char
      outer.appendChild(inner)
      wordSpan.appendChild(outer)
      chars.push(inner)
    }
    el.appendChild(wordSpan)
  }
  return chars
}
