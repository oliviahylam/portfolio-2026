// Carousels: <div class="carousel" data-carousel> with a .carousel__track of .carousel__slide.
// Auto-rotates every few seconds, pauses on hover/focus or when off-screen, and is
// navigated only with the arrow buttons (no swiping or horizontal scrolling).
const INTERVAL = 5000;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  let idx = 0;
  const show = (i: number, smooth = true) => {
    idx = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[idx].offsetLeft - track.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    count.textContent = `${pad(idx + 1)} / ${pad(slides.length)}`;
    fill.style.width = `${((idx + 1) / slides.length) * 100}%`;
    track.style.height = `${slides[idx].offsetHeight}px`;
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== idx)));
  };

  // autoplay
  let timer = 0, hovering = false, visible = false;
  const stop = () => { clearInterval(timer); timer = 0; };
  const start = () => {
    stop();
    if (reduced || hovering || !visible || slides.length < 2) return;
    timer = window.setInterval(() => show(idx + 1), INTERVAL);
  };
  root.addEventListener('mouseenter', () => { hovering = true; stop(); });
  root.addEventListener('mouseleave', () => { hovering = false; start(); });
  root.addEventListener('focusin', () => { hovering = true; stop(); });
  root.addEventListener('focusout', () => { hovering = false; start(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }, { threshold: 0.35 }).observe(root);

  prev.addEventListener('click', () => { show(idx - 1); start(); });
  next.addEventListener('click', () => { show(idx + 1); start(); });

  // block swipes / trackpad scrolling; arrows are the only navigation
  track.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault(); }, { passive: false });
  window.addEventListener('resize', () => show(idx, false));
  show(0, false);
});
