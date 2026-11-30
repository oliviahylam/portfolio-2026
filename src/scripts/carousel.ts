// Swipeable carousels: <div class="carousel" data-carousel> with a .carousel__track of .carousel__slide.
// Adds prev/next buttons, a counter and a progress bar. Works with touch, trackpad and arrow keys.
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('.carousel__track');
  if (!track) return;
  const slides = [...track.querySelectorAll<HTMLElement>(':scope > .carousel__slide')];
  if (!slides.length) return;
  const label = root.dataset.label ?? '';
  const bar = document.createElement('div');
  bar.className = 'carousel__bar';
  bar.innerHTML = `<span class="carousel__label">${label}</span><span class="carousel__count" aria-live="polite"></span>
    <button type="button" class="carousel__btn" data-dir="-1" aria-label="Previous slide">←</button>
    <button type="button" class="carousel__btn" data-dir="1" aria-label="Next slide">→</button>`;
  root.prepend(bar);
  const prog = document.createElement('div');
  prog.className = 'carousel__progress';
  prog.innerHTML = '<i></i>';
  root.append(prog);
  const count = bar.querySelector<HTMLElement>('.carousel__count')!;
  const [prev, next] = [...bar.querySelectorAll<HTMLButtonElement>('.carousel__btn')];
  const fill = prog.querySelector<HTMLElement>('i')!;
  const pad = (n: number) => String(n).padStart(2, '0');
  const current = () => {
    const x = track.scrollLeft;
    let best = 0, d = Infinity;
    slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
    return best;
  };
  const update = () => {
    const i = current();
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const idx = atEnd ? slides.length - 1 : i;
    count.textContent = `${pad(idx + 1)} / ${pad(slides.length)}`;
    fill.style.width = `${((idx + 1) / slides.length) * 100}%`;
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = atEnd;
    track.style.height = `${slides[idx].offsetHeight}px`;
  };
  const go = (dir: number) => {
    const i = Math.min(slides.length - 1, Math.max(0, current() + dir));
    track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.tabIndex = 0;
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  let raf = 0;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', update);
  update();
});
