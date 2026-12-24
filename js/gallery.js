const work = document.querySelector('#work');
const entries = [...work.querySelectorAll('article')];
const art = entries.map(entry => entry.querySelector('.art'));
const descriptions = entries.map(entry => entry.querySelector("div"));
const numbers = entries.map(entry => {
  const number = entry.querySelector("span");
  number.remove();
  return number.textContent;
});
const count = entries.length;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
work.setAttribute('aria-roledescription', 'carousel');
work.innerHTML = `
  <div class="stage"></div>
  <div class="controls">
    <button aria-label="Previous work">←</button>
    <output></output>
    <button aria-label="Next work">→</button>
  </div>
  <article class="caption"></article>`;
const stage = work.querySelector('.stage');
const caption = work.querySelector('.caption');
const [prev, next] = work.querySelectorAll('button');
stage.append(...art);
let position = 0, target = 0, frame, drag, moved = false;
const wrap = n => ((n % count) + count) % count;

function describe() {
  work.querySelector('output').textContent = numbers[wrap(target)];
  caption.replaceChildren(descriptions[wrap(target)]);
  for (const [i, link] of art.entries()) {
    link.tabIndex = i === wrap(target) ? 0 : -1;
    link.inert = i !== wrap(target);
    link.draggable = false;
  }
}

function draw() {
  art.forEach((link, i) => {
    // Wrap images only while they are outside the visible strip.
    const d = wrap(i - position + count / 2) - count / 2;
    const distance = Math.abs(d);
    link.style.transform = `translateX(${d * 70}%) scale(${1 - .69 * Math.min(distance, 1)})`;
    link.style.opacity = Math.max(0, 1 - 2 * distance);
    link.style.zIndex = Math.round(10 - distance * 5);
  });
}

function select(n) {
  cancelAnimationFrame(frame);
  target = n;
  describe();
  const from = position;
  const start = performance.now();
  function tick(now) {
    const t = reduced.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 360));
    position = target + (from - target) * (1 - t) ** 3;
    draw();
    if (t < 1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
prev.onclick = () => select(target - 1);
next.onclick = () => select(target + 1);
work.onkeydown = e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    (e.key === 'ArrowLeft' ? prev : next).click();
  }
};
stage.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  moved = false;
  drag = { id: e.pointerId, x: e.clientX, width: stage.clientWidth * .41 };
};
stage.onpointermove = e => {
  if (drag?.id !== e.pointerId) return;
  const dx = drag.x - e.clientX;
  if (!moved && Math.abs(dx) < 7) return;
  if (!moved) {
    stage.setPointerCapture(e.pointerId);
    drag.from = position;
    moved = true;
  }
  cancelAnimationFrame(frame);
  drag.delta = Math.max(-1, Math.min(1, dx / drag.width));
  if (!reduced.matches) {
    position = drag.from + drag.delta;
    frame = requestAnimationFrame(draw);
  }
};
window.addEventListener('pointerup', finish);
window.addEventListener('pointercancel', finish);
function finish(e) {
  if (drag?.id !== e.pointerId) return;
  if (moved) select(e.type === 'pointerup' && Math.abs(drag.delta) > .22
    ? Math.round(drag.from) + Math.sign(drag.delta) : target);
  drag = null;
}
stage.onclick = e => {
  const i = art.indexOf(e.target.closest('.art'));
  if (moved && e.detail) { e.preventDefault(); return; }
  if (i < 0 || i === wrap(target)) return;
  e.preventDefault();
  select(target + (i === wrap(target + 1) ? 1 : -1));
};
describe();
draw();
