// Keep the original lettering available when the visitor switches back.
const readingButton = document.querySelector('#reading');
const letters = document.querySelectorAll('nav a, h1, main a[aria-label], main h2[aria-label], main h3[aria-label], summary[aria-label], footer a[aria-label]');
for (const node of letters) {
  if (!node.textContent.trim() || node.querySelector('img')) continue;
  const original = document.createElement('span');
  original.className = 'lettering';
  original.append(...node.childNodes);
  const text = document.createElement('span');
  text.className = 'readable';
  text.textContent = node.getAttribute('aria-label');
  node.append(original, text);
}
function setReading(on) {
  document.documentElement.classList.toggle('reading', on);
  readingButton.setAttribute('aria-pressed', String(on));
}
try { setReading(localStorage.getItem('pf-reading') === 'yes'); } catch {}
readingButton.hidden = false;
readingButton.onclick = () => {
  const on = !document.documentElement.classList.contains('reading');
  setReading(on);
  try { localStorage.setItem('pf-reading', on ? 'yes' : 'no'); } catch {}
};
