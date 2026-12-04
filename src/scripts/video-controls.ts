// Controls for looping content videos (case studies + covers):
// - every video: pause/play
// - longer videos (> 12s): restart button + a scrubbable timeline
// "Reduce motion" users get videos that start paused.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = {
  pause: '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" rx="1"/><rect x="8.5" y="1" width="3.5" height="12" rx="1"/></svg>',
  play: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9.5-5.5z"/></svg>',
  soundOff: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 5h2.5l3.5-3v10L4 9H1.5z"/><path d="M9.5 5l3 4m0-4l-3 4" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>',
  soundOn: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 5h2.5l3.5-3v10L4 9H1.5z"/><path d="M9.5 4.5a3.5 3.5 0 0 1 0 5M11 3a5.5 5.5 0 0 1 0 8" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>',
  expand: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 5V1.5H5M9 1.5h3.5V5M12.5 9v3.5H9M5 12.5H1.5V9" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  restart: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 2a5 5 0 1 1-4.6 3H1l2.4-3L6 5H4.5A3.5 3.5 0 1 0 7 3.5V2z"/></svg>',
};
const LONG = 12;

document.querySelectorAll<HTMLVideoElement>('.prose video, .story-cover video, .ed-cover video, .cover video, .pg-item video[data-sound], .pg-item video[data-controls]').forEach((v) => {
  if (v.closest('.a-ambient')) return; // ambient loops: no controls
  const wrap = document.createElement('span');
  wrap.className = 'vid';
  v.parentNode!.insertBefore(wrap, v);
  wrap.appendChild(v);

  const bar = document.createElement('span');
  bar.className = 'vid__controls';
  wrap.appendChild(bar);

  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'vid__btn';
  bar.appendChild(play);

  const sync = () => {
    wrap.classList.toggle('is-paused', v.paused);
    play.innerHTML = v.paused ? ICON.play : ICON.pause;
    play.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
  };
  play.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
  v.addEventListener('play', sync);
  v.addEventListener('pause', sync);

  // optional sound toggle (videos marked data-sound); only one video plays sound at a time
  if (v.hasAttribute('data-sound')) {
    const snd = document.createElement('button');
    snd.type = 'button';
    snd.className = 'vid__btn';
    const paintSnd = () => {
      snd.innerHTML = v.muted ? ICON.soundOff : ICON.soundOn;
      snd.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
    };
    snd.addEventListener('click', () => {
      const on = v.muted;
      if (on) document.querySelectorAll<HTMLVideoElement>('video[data-sound]').forEach((o) => { if (o !== v && !o.muted) { o.muted = true; o.dispatchEvent(new Event('volumechange')); } });
      v.muted = !on;
      if (on) { v.currentTime = 0; v.play(); }
    });
    v.addEventListener('volumechange', paintSnd);
    bar.appendChild(snd);
    paintSnd();
  }

  const addTimeline = () => {
    if (!(v.duration > LONG) || bar.querySelector('.vid__range')) return;
    wrap.classList.add('vid--long');
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.className = 'vid__btn';
    restart.innerHTML = ICON.restart;
    restart.setAttribute('aria-label', 'Restart video');
    restart.addEventListener('click', () => { v.currentTime = 0; v.play(); });
    bar.appendChild(restart);

    const range = document.createElement('input');
    range.type = 'range';
    range.className = 'vid__range';
    range.min = '0';
    range.max = '1000';
    range.value = '0';
    range.setAttribute('aria-label', 'Video timeline');
    bar.appendChild(range);
    let seeking = false;
    const paint = () => {
      const pct = (v.currentTime / v.duration) * 100 || 0;
      if (!seeking) range.value = String(Math.round(pct * 10));
      range.style.setProperty('--p', `${pct}%`);
    };
    v.addEventListener('timeupdate', paint);
    range.addEventListener('input', () => {
      seeking = true;
      v.currentTime = (Number(range.value) / 1000) * v.duration;
      range.style.setProperty('--p', `${Number(range.value) / 10}%`);
    });
    range.addEventListener('change', () => { seeking = false; });
  };
  // click-to-fullscreen (videos marked data-expand, and sound-enabled covers): opens with sound on
  if (v.hasAttribute('data-expand') || (v.hasAttribute('data-sound') && v.closest('.story-cover'))) {
    wrap.classList.add('vid--expand');
    const open = () => {
      const fv = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
      v.muted = false;
      v.dispatchEvent(new Event('volumechange'));
      v.currentTime = 0;
      v.play();
      if (v.requestFullscreen) v.requestFullscreen().catch(() => fv.webkitEnterFullscreen?.());
      else fv.webkitEnterFullscreen?.();
    };
    const ex = document.createElement('button');
    ex.type = 'button';
    ex.className = 'vid__btn';
    ex.innerHTML = ICON.expand;
    ex.setAttribute('aria-label', v.hasAttribute('data-sound') ? 'Watch fullscreen with sound' : 'Watch fullscreen');
    ex.addEventListener('click', open);
    bar.appendChild(ex);
    v.addEventListener('click', open);
    v.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { v.muted = true; v.dispatchEvent(new Event('volumechange')); } });
  }

  if (v.readyState >= 1) addTimeline();
  else v.addEventListener('loadedmetadata', addTimeline, { once: true });

  if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
  sync();
});
