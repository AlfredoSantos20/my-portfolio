import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const MAX_PARALLEL_REQUESTS = 6;
const DPR_CAP = 2;

const frameUrl = (tier, index) =>
  `${tier.path}${String(index + 1).padStart(tier.pad, '0')}${tier.ext}`;

/**
 * Draws one frame of a pre-rendered image sequence onto a canvas, chosen from a
 * normalized progress value (0..1) supplied imperatively via `ref.current.setProgress(p)`.
 * Rendering happens in requestAnimationFrame and only when the visible frame changes.
 */
const ScrollSequenceCanvas = forwardRef(function ScrollSequenceCanvas(
  { tier, tierName = 'desktop', poster },
  ref,
) {
  const canvasRef = useRef(null);
  const posterRef = useRef(null);
  const store = useRef({
    images: [],
    loaded: new Uint8Array(0),
    target: 0,
    progress: 0,
    drawn: -1,
    raf: 0,
    ctx: null,
    firstPaint: false,
  });

  // Find the closest frame that has finished loading (progressive loading leaves gaps).
  const nearestLoaded = (index) => {
    const { loaded } = store.current;
    const count = loaded.length;
    if (loaded[index]) return index;
    for (let offset = 1; offset < count; offset += 1) {
      if (index - offset >= 0 && loaded[index - offset]) return index - offset;
      if (index + offset < count && loaded[index + offset]) return index + offset;
    }
    return -1;
  };

  const draw = () => {
    const s = store.current;
    s.raf = 0;
    const canvas = canvasRef.current;
    if (!canvas || !s.ctx) return;

    const index = nearestLoaded(Math.round(s.target));
    if (index < 0 || index === s.drawn) return;
    // Don't jump back to a distant sample when the previous frame was evicted.
    if (s.drawn >= 0 && Math.abs(index - s.target) >= Math.abs(s.drawn - s.target)) return;

    const img = s.images[index];
    const cw = canvas.width;
    const ch = canvas.height;
    // object-fit: cover
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    s.ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    s.drawn = index;

    if (!s.firstPaint) {
      s.firstPaint = true;
      canvas.style.opacity = '1';
      if (posterRef.current) posterRef.current.style.opacity = '0';
    }
  };

  const schedule = () => {
    const s = store.current;
    if (!s.raf) s.raf = requestAnimationFrame(draw);
  };

  useImperativeHandle(
    ref,
    () => ({
      setProgress(progress) {
        const s = store.current;
        s.progress = progress;
        const count = s.images.length;
        if (!count) return;
        s.target = Math.min(1, Math.max(0, progress)) * (count - 1);
        s.prioritize?.();
        schedule();
      },
    }),
    // `schedule` only touches refs, so the handle never needs to change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Canvas sizing: match CSS size × capped device pixel ratio, redraw on resize.
  useEffect(() => {
    const canvas = canvasRef.current;
    const s = store.current;
    s.ctx = canvas.getContext('2d', { alpha: false });

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      // Scale directly to display pixels instead of stretching a source-sized canvas.
      // Bound the buffer on high-DPI displays to keep scroll draws inexpensive.
      const pixelBudget = tierName === 'mobile' ? 2_000_000 : 4_000_000;
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP,
        Math.sqrt(pixelBudget / (clientWidth * clientHeight)));
      const width = Math.max(1, Math.round(clientWidth * dpr));
      const height = Math.max(1, Math.round(clientHeight * dpr));
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      s.ctx.imageSmoothingEnabled = true;
      s.ctx.imageSmoothingQuality = 'high';
      s.drawn = -1;
      if (s.raf) cancelAnimationFrame(s.raf);
      draw();
      if (s.drawn < 0) {
        canvas.style.opacity = '0';
        if (posterRef.current) posterRef.current.style.opacity = '1';
        s.firstPaint = false;
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    window.addEventListener('resize', resize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tierName]);

  // Progressive, concurrency-limited preloading of the frames for the selected tier.
  useEffect(() => {
    const s = store.current;
    const count = tier.count;
    s.images = new Array(count);
    s.loaded = new Uint8Array(count);
    s.drawn = -1;

    let cancelled = false;
    // Keep sparse coverage for long jumps plus a small bidirectional decode window.
    const radius = tierName === 'desktop' ? 8 : 9;
    const samples = Array.from({ length: 9 }, (_, i) => Math.round(i * (count - 1) / 8));
    const failed = new Set();
    let queue = [];
    let wanted = new Set();
    let center = -1;
    let active = 0;
    s.target = s.progress * (count - 1);

    function pump() {
      while (!cancelled && active < MAX_PARALLEL_REQUESTS && queue.length) {
        const index = queue.shift();
        if (s.images[index] || failed.has(index)) continue;
        const img = new Image();
        img.decoding = 'async';
        img.fetchPriority = index === center ? 'high' : 'low';
        s.images[index] = img;
        active++;

        function finish(ok) {
          if (cancelled) return;
          active--;
          if (!ok) failed.add(index);
          if (ok && wanted.has(index)) {
            s.loaded[index] = 1;
            schedule();
          } else s.images[index] = null;
          pump();
        }

        img.onload = () => {
          if (img.decode) img.decode().then(() => finish(true), () => finish(false));
          else finish(true);
        };
        img.onerror = () => finish(false);
        img.src = frameUrl(tier, index);
      }
    }

    s.prioritize = () => {
      const next = Math.round(s.target);
      if (center === next) return;
      const direction = next >= center ? 1 : -1;
      center = next;
      const nearby = [center, center + direction, center + 2 * direction];
      for (let step = 1; step <= radius; step++) {
        nearby.push(center + direction * step, center - direction * step);
      }
      wanted = new Set([...nearby, ...samples].filter(i => i >= 0 && i < count));
      // Give long jumps early coverage even if scrolling never settles.
      queue = [...nearby.slice(0, 6), ...samples, ...nearby.slice(6)]
        .filter(i => wanted.has(i) && !s.images[i]);
      s.loaded.forEach((ready, i) => {
        if (ready && !wanted.has(i)) {
          s.loaded[i] = 0;
          s.images[i] = null;
        }
      });
      pump();
    };
    s.prioritize();

    return () => {
      cancelled = true;
      s.prioritize = null;
      queue.length = 0;
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tier, tierName]);

  return (
    <>
      {poster && (
        <img
          ref={posterRef}
          src={poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-200"
      />
    </>
  );
});

export default ScrollSequenceCanvas;
