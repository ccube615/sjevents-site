// Page motion: scroll reveals, count-up numbers, card spotlight, scroll-linked
// lines, parallax and the hero background video. No libraries.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export function initMotion(): void {
  /* 1. Reveal on scroll, with optional stagger */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) {
        const el = e.target as HTMLElement;
        el.classList.add('in');
        revealObserver.unobserve(el);
        // Drop the stagger delay once revealed so hover transitions respond at once.
        setTimeout(() => el.style.removeProperty('--d'), 2200);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const parent of document.querySelectorAll<HTMLElement>('[data-stagger]')) {
    parent.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) => el.style.setProperty('--d', `${i * 90}ms`));
  }
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* 2. Count-up numbers */
  const animateCount = (el: HTMLElement): void => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    const duration = 1600;
    const start = performance.now();
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const step = (now: number) => {
      const prog = clamp((now - start) / duration, 0, 1);
      el.textContent = `${Math.round(easeOutExpo(prog) * target).toLocaleString('en-US')}${suffix}`;
      if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!reduce) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) {
          countObserver.unobserve(e.target);
          animateCount(e.target as HTMLElement);
        }
      },
      { threshold: 0.4 },
    );
    for (const el of document.querySelectorAll<HTMLElement>('[data-count]')) {
      if (!Number.isFinite(Number(el.dataset.count))) continue;
      el.textContent = `0${el.dataset.suffix ?? ''}`;
      // Numbers inside the hero fade in late: start counting only once they appear.
      const rise = el.closest<HTMLElement>('.rise');
      const wait = rise ? parseFloat(getComputedStyle(rise).animationDelay) * 1000 || 0 : 0;
      setTimeout(() => countObserver.observe(el), wait + 150);
    }
  }

  /* 3. Cursor spotlight on cards */
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !(e.target instanceof Element)) return;
      const target = e.target.closest<HTMLElement>('.card, .spot');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      target.style.setProperty('--my', `${e.clientY - rect.top}px`);
    },
    { passive: true },
  );

  /* 4. Scroll-linked values: page progress, drawn lines, parallax */
  const drawEls = document.querySelectorAll<HTMLElement>('[data-draw]');
  const parallaxEls = document.querySelectorAll<HTMLElement>('[data-parallax]');
  const lastOffset = new WeakMap<HTMLElement, number>();
  const scrollLine = document.querySelector<HTMLElement>('.scroll-line');
  if (reduce) drawEls.forEach((el) => el.style.setProperty('--draw', '1'));

  const frame = (): void => {
    // Read every measurement first, then write, so the browser lays out once per frame.
    const vh = innerHeight;
    const ratio = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - vh), 0, 1);
    const draws = reduce ? [] : [...drawEls].map((el) => [el, el.getBoundingClientRect()] as const);
    const doParallax = !reduce && innerWidth >= 700;
    const pars = doParallax ? [...parallaxEls].map((el) => [el, el.getBoundingClientRect()] as const) : [];

    if (scrollLine) scrollLine.style.transform = `scaleX(${ratio.toFixed(4)})`;
    for (const [el, r] of draws) {
      el.style.setProperty('--draw', clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1).toFixed(3));
    }
    if (!doParallax) {
      parallaxEls.forEach((el) => { el.style.transform = ''; lastOffset.delete(el); });
      return;
    }
    for (const [el, r] of pars) {
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const baseTop = r.top - (lastOffset.get(el) ?? 0);
      const offset = (baseTop + r.height / 2 - vh / 2) * Number(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      lastOffset.set(el, offset);
    }
  };
  let ticking = false;
  const onScrollResize = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; frame(); });
  };
  addEventListener('scroll', onScrollResize, { passive: true });
  addEventListener('resize', onScrollResize, { passive: true });
  frame();

  /* Photo strips: load every image once the strip is about a screen away, because
     lazy images inside a moving, clipped row may never be asked to load in Safari. */
  const preload = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
        preload.unobserve(e.target);
      }
    },
    { rootMargin: '100% 0px' },
  );
  document.querySelectorAll('[data-preload]').forEach((el) => preload.observe(el));

  /* 5. Hero background video: poster first, video after the page has loaded */
  const v = document.querySelector<HTMLVideoElement>('video[data-hero]');
  if (!v) return;
  const tall = matchMedia('(max-width: 760px), (orientation: portrait)').matches;
  const poster = tall ? v.dataset.posterTall : v.dataset.posterWide;
  if (poster) {
    const img = new Image();
    img.onload = () => v.classList.add('on');
    img.src = poster;
    v.poster = poster;
  }
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (reduce || conn?.saveData) return;

  let started = false;
  let intersecting = true;
  const play = () => { if (started && intersecting && !document.hidden) v.play().catch(() => {}); };
  const start = () => {
    const src = tall ? v.dataset.tall : v.dataset.wide;
    if (!src) return;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.src = src;
    started = true;
    play();
  };
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
  v.addEventListener('playing', () => v.classList.add('on'));

  new IntersectionObserver(
    (entries) => {
      for (const e of entries) intersecting = e.isIntersecting;
      if (intersecting) play();
      else v.pause();
    },
    { threshold: 0.05 },
  ).observe(v.closest('section') ?? v);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) v.pause();
    else play();
  });
}
