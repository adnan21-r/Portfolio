// The contact address shown on the page
const EMAIL = 'adnan.atelier.lb@gmail.com'

const all = s => document.querySelectorAll(s), said = document.querySelector('#said')
all('[data-mail]').forEach(a => { a.href = `mailto:${EMAIL}?subject=${encodeURIComponent('A website for my brand')}`; if ('show' in a.dataset) a.textContent = EMAIL })

document.querySelector('#copy').onclick = async () => {
  let ok = true
  try { await navigator.clipboard.writeText(EMAIL) } catch {
    const t = document.createElement('textarea'); t.value = EMAIL; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select()
    ok = document.execCommand('copy'); t.remove()
  }
  said.textContent = ok ? 'Address copied.' : 'Copying is blocked here. Press and hold the address instead.'
}
