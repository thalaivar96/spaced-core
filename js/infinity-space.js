// Opt-in InfinitySpace halftone dot-matrix theme controller (@spaced/core v1.5.0).
// Supports 'canvas' (InfinitySpace-canvas, default) and 'frame' (InfinitySpace-frame).

export const INFINITY_MODES = Object.freeze({
  CANVAS: 'canvas',
  FRAME: 'frame',
});

export function normalizeInfinityMode(mode) {
  if (mode === INFINITY_MODES.FRAME || mode === 'InfinitySpace-frame') {
    return INFINITY_MODES.FRAME;
  }
  return INFINITY_MODES.CANVAS;
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
}

function createLayerCanvas(className) {
  const canvas = document.createElement('canvas');
  canvas.className = className;
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

function measureCanvas(containerEl, canvas, ctx) {
  if (!containerEl || !canvas || !ctx) return { width: 0, height: 0 };
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = containerEl.clientWidth;
  const height = containerEl.clientHeight;
  if (!width || !height) return { width: 0, height: 0 };

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}

/**
 * Mount the opt-in InfinitySpace halftone matrix onto a SPACED shell.
 * Defaults to 'canvas' (InfinitySpace-canvas).
 */
export function mountInfinitySpace({
  mode = INFINITY_MODES.CANVAS,
  shell = null,
  hero = null,
  footer = null,
  scrollMain = null,
  spacing = 18,
  waveSpeed = 2.5,
  waveFrequency = 0.14,
} = {}) {
  if (typeof document === 'undefined') {
    return {
      getMode: () => normalizeInfinityMode(mode),
      setMode: () => {},
      redraw: () => {},
      destroy: () => {},
    };
  }

  const shellEl = shell || document.querySelector('.system-shell, .shell');
  if (!shellEl) {
    return {
      getMode: () => normalizeInfinityMode(mode),
      setMode: () => {},
      redraw: () => {},
      destroy: () => {},
    };
  }

  const scrollEl =
    scrollMain || shellEl.querySelector('.system-main, .page-main') || null;

  let currentMode = normalizeInfinityMode(mode);
  shellEl.setAttribute('data-infinity-space', currentMode);

  let siteCanvas = shellEl.querySelector(':scope > .infinity-backdrop-canvas');
  let createdSiteCanvas = false;
  if (!siteCanvas) {
    siteCanvas = createLayerCanvas('infinity-backdrop-canvas');
    shellEl.prepend(siteCanvas);
    createdSiteCanvas = true;
  }

  let heroCanvas = hero?.querySelector(':scope > .infinity-hero-canvas') || null;
  let createdHeroCanvas = false;
  if (hero) {
    hero.classList.add('infinity-frame-hero');
    if (!heroCanvas) {
      heroCanvas = createLayerCanvas('infinity-hero-canvas');
      hero.prepend(heroCanvas);
      createdHeroCanvas = true;
    }
  }

  let footerCanvas =
    footer?.querySelector(':scope > .infinity-footer-canvas') || null;
  let createdFooterCanvas = false;
  if (footer) {
    footer.classList.add('infinity-frame-footer');
    if (!footerCanvas) {
      footerCanvas = createLayerCanvas('infinity-footer-canvas');
      footer.prepend(footerCanvas);
      createdFooterCanvas = true;
    }
  }

  const siteCtx = siteCanvas.getContext('2d', { alpha: false });
  const heroCtx = heroCanvas?.getContext('2d', { alpha: false }) || null;
  const footerCtx = footerCanvas?.getContext('2d', { alpha: false }) || null;

  const minRadius = 0.42;
  const edgeRadiusBoost = 1.85;
  const waveRadiusBoost = 1.2;

  let time = 0;
  let lastTs = 0;
  let rafId = 0;
  let destroyed = false;

  let siteSize = { width: 0, height: 0 };
  let heroSize = { width: 0, height: 0 };
  let footerSize = { width: 0, height: 0 };

  function getPalette() {
    const isLight =
      document.documentElement.getAttribute('data-theme') === 'light';
    if (currentMode === INFINITY_MODES.FRAME) {
      return isLight
        ? {
            bgColor: '#f4f4f4',
            dotRgb: '20, 20, 20',
            minAlpha: 0.05,
            maxAlpha: 0.56,
          }
        : {
            bgColor: '#0e0e0e',
            dotRgb: '216, 216, 216',
            minAlpha: 0.07,
            maxAlpha: 0.85,
          };
    }

    return isLight
      ? {
          bgColor: '#eeeeee',
          dotRgb: '20, 20, 20',
          minAlpha: 0.06,
          maxAlpha: 0.54,
        }
      : {
          bgColor: '#070708',
          dotRgb: '216, 216, 216',
          minAlpha: 0.08,
          maxAlpha: 0.78,
        };
  }

  function drawCanvasBackdrop() {
    if (!siteCtx || !siteSize.width || !siteSize.height) return;
    const { width, height } = siteSize;
    const palette = getPalette();

    siteCtx.fillStyle = palette.bgColor;
    siteCtx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;
    const scrollShift = (scrollEl?.scrollTop || 0) * 0.004;
    const phase = time + scrollShift;

    for (let row = 0; row < rows; row++) {
      const y = row * spacing;
      const xOffset = row % 2 === 1 ? spacing * 0.5 : 0;

      for (let col = 0; col < cols; col++) {
        const x = col * spacing - xOffset;
        const dx = (x - cx) / cx;
        const dy = (y - cy) / cy;
        const dist = Math.min(Math.sqrt(dx * dx * 0.75 + dy * dy * 0.65), 1.25);
        const edgeFactor = Math.pow(dist / 1.25, 1.35);
        const motionMask = 0.32 + 0.68 * edgeFactor;

        const wave1 = (Math.sin((col + row) * waveFrequency - phase) + 1) * 0.5;
        const wave2 =
          (Math.cos(
            (col * 0.55 - row * 0.75) * waveFrequency + phase * 0.75
          ) +
            1) *
          0.5;
        const intensity = wave1 * 0.65 + wave2 * 0.35;
        const eased = Math.pow(intensity, 1.7);

        const radius =
          minRadius +
          edgeFactor * edgeRadiusBoost +
          eased * motionMask * waveRadiusBoost;

        const alpha = Math.min(
          1,
          palette.minAlpha +
            edgeFactor * (palette.maxAlpha - palette.minAlpha) * (0.35 + 0.65 * eased) +
            eased * motionMask * 0.18
        );

        siteCtx.beginPath();
        siteCtx.arc(x, y, radius, 0, Math.PI * 2);
        siteCtx.fillStyle = `rgba(${palette.dotRgb}, ${alpha.toFixed(3)})`;
        siteCtx.fill();
      }
    }
  }

  function drawFrameHero() {
    if (!heroCtx || !heroSize.width || !heroSize.height) return;
    const { width, height } = heroSize;
    const palette = getPalette();

    heroCtx.fillStyle = palette.bgColor;
    heroCtx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.48;
    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;
    const fadeStart = height * 0.74;

    for (let row = 0; row < rows; row++) {
      const y = row * spacing;
      const xOffset = row % 2 === 1 ? spacing * 0.5 : 0;
      const bottomFade =
        y > fadeStart
          ? Math.max(0, 1 - (y - fadeStart) / Math.max(1, height - fadeStart))
          : 1;
      if (bottomFade <= 0.01) continue;

      for (let col = 0; col < cols; col++) {
        const x = col * spacing - xOffset;
        const dx = (x - cx) / cx;
        const dy = (y - cy) / cy;
        const dist = Math.min(Math.sqrt(dx * dx * 0.65 + dy * dy * 1.1), 1.25);
        const edgeFactor = Math.pow(dist / 1.25, 1.65);
        const motionMask = 0.24 + 0.76 * edgeFactor;

        const wave1 = (Math.sin((col + row) * waveFrequency - time) + 1) * 0.5;
        const wave2 =
          (Math.cos(
            (col * 0.55 - row * 0.75) * waveFrequency + time * 0.75
          ) +
            1) *
          0.5;
        const intensity = wave1 * 0.65 + wave2 * 0.35;
        const eased = Math.pow(intensity, 1.7);

        const radius =
          (minRadius +
            edgeFactor * edgeRadiusBoost +
            eased * motionMask * waveRadiusBoost) *
          (0.45 + 0.55 * bottomFade);

        const alpha =
          Math.min(
            1,
            palette.minAlpha +
              edgeFactor * (palette.maxAlpha - palette.minAlpha) * (0.32 + 0.68 * eased) +
              eased * motionMask * 0.16
          ) * bottomFade;

        heroCtx.beginPath();
        heroCtx.arc(x, y, radius, 0, Math.PI * 2);
        heroCtx.fillStyle = `rgba(${palette.dotRgb}, ${alpha.toFixed(3)})`;
        heroCtx.fill();
      }
    }
  }

  function drawFrameFooter() {
    if (!footerCtx || !footerSize.width || !footerSize.height) return;
    const { width, height } = footerSize;
    const palette = getPalette();

    footerCtx.fillStyle = palette.bgColor;
    footerCtx.fillRect(0, 0, width, height);

    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;

    for (let row = 0; row < rows; row++) {
      const y = row * spacing;
      const xOffset = row % 2 === 1 ? spacing * 0.5 : 0;
      const depthRatio = Math.min(1, Math.max(0, y / Math.max(1, height)));
      const fadeIn = Math.pow(depthRatio, 1.35);
      if (fadeIn <= 0.02) continue;

      for (let col = 0; col < cols; col++) {
        const x = col * spacing - xOffset;
        const radius = 0.5 + fadeIn * 1.35;
        const alpha = fadeIn * 0.34;

        footerCtx.beginPath();
        footerCtx.arc(x, y, radius, 0, Math.PI * 2);
        footerCtx.fillStyle = `rgba(${palette.dotRgb}, ${alpha.toFixed(3)})`;
        footerCtx.fill();
      }
    }
  }

  function drawActive() {
    if (destroyed) return;
    if (currentMode === INFINITY_MODES.FRAME) {
      drawFrameHero();
      drawFrameFooter();
    } else {
      drawCanvasBackdrop();
    }
  }

  function resizeAll() {
    if (destroyed) return;
    siteSize = measureCanvas(shellEl, siteCanvas, siteCtx);
    if (hero && heroCanvas && heroCtx) {
      heroSize = measureCanvas(hero, heroCanvas, heroCtx);
    }
    if (footer && footerCanvas && footerCtx) {
      footerSize = measureCanvas(footer, footerCanvas, footerCtx);
    }
    drawActive();
  }

  function step(ts) {
    rafId = 0;
    if (destroyed || prefersReducedMotion() || document.hidden) {
      lastTs = 0;
      return;
    }
    if (lastTs) {
      const dt = Math.min((ts - lastTs) / 1000, 0.1);
      time += dt * waveSpeed;
    }
    lastTs = ts;
    drawActive();
    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (destroyed) return;
    if (prefersReducedMotion()) {
      drawActive();
      return;
    }
    if (!rafId && !document.hidden) {
      lastTs = 0;
      rafId = requestAnimationFrame(step);
    }
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTs = 0;
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(resizeAll);
    ro.observe(shellEl);
    if (hero) ro.observe(hero);
    if (footer) ro.observe(footer);
  } else {
    window.addEventListener('resize', resizeAll);
  }

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const onMotionChange = () => {
    if (motionQuery?.matches) {
      stop();
      drawActive();
    } else {
      start();
    }
  };
  motionQuery?.addEventListener?.('change', onMotionChange);

  const themeObserver =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => drawActive())
      : null;
  themeObserver?.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  resizeAll();
  start();

  return {
    getMode: () => currentMode,
    setMode(nextMode) {
      const normalized = normalizeInfinityMode(nextMode);
      if (normalized === currentMode) return currentMode;
      currentMode = normalized;
      shellEl.setAttribute('data-infinity-space', currentMode);
      requestAnimationFrame(() => resizeAll());
      return currentMode;
    },
    redraw: drawActive,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      stop();
      ro?.disconnect();
      if (!ro) window.removeEventListener('resize', resizeAll);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery?.removeEventListener?.('change', onMotionChange);
      themeObserver?.disconnect();
      shellEl.removeAttribute('data-infinity-space');
      if (createdSiteCanvas) siteCanvas.remove();
      if (hero) hero.classList.remove('infinity-frame-hero');
      if (createdHeroCanvas && heroCanvas) heroCanvas.remove();
      if (footer) footer.classList.remove('infinity-frame-footer');
      if (createdFooterCanvas && footerCanvas) footerCanvas.remove();
    },
  };
}
