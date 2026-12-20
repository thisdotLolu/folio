<script lang="ts">
  import { onMount } from 'svelte';

  let canvas: HTMLCanvasElement;
  let ready = false;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // density ramp for the flowing field, symbols for the cursor "lens"
    const RAMP = ' .:-=+*#%';
    const CODE = '{}[]()<>/\\;=+*01';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, cols = 0, rows = 0;
    let cw = 9, ch = 16, fs = 13, dpr = 1;
    let rgb = '246,246,246';
    let raf = 0;
    let running = false;
    let last = 0;

    let ripples: { x: number; y: number; t0: number }[] = [];

    function readColor() {
      const nums = getComputedStyle(canvas).color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
      if (nums && nums.length === 3) {
        const scale = nums.every((n) => n <= 1) ? 255 : 1; // color(srgb 0.96 …) vs rgb(246 …)
        rgb = nums.map((n) => Math.round(n * scale)).join(',');
      }
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 640;
      cw = small ? 8 : 9;
      ch = small ? 14 : 16;
      fs = small ? 11 : 13;
      cols = Math.ceil(w / cw);
      rows = Math.ceil(h / ch);
      ctx!.font = `${fs}px "Geist Mono", ui-monospace, monospace`;
      ctx!.textAlign = 'center';
      ctx!.textBaseline = 'middle';
      readColor();
      if (!running) draw(performance.now());
    }

    const hash = (a: number, b: number, c: number) =>
      ((a * 73856093) ^ (b * 19349663) ^ (c * 83492791)) >>> 0;

    function draw(now: number) {
      const t = now * 0.001;
      ctx!.clearRect(0, 0, w, h);
      ctx!.fillStyle = `rgb(${rgb})`;

      const flick = Math.floor(t * 8);
      ripples = ripples.filter((r) => (now - r.t0) / 1000 < 1.6);

      for (let j = 0; j < rows; j++) {
        const y = j * ch + ch / 2;
        for (let i = 0; i < cols; i++) {
          const x = i * cw + cw / 2;

          // layered sines = slow, liquid plasma
          let v =
            Math.sin(i * 0.09 + t * 0.55) +
            Math.sin(j * 0.14 - t * 0.4) +
            Math.sin((i + j) * 0.06 + t * 0.3) +
            Math.sin(Math.hypot(i - cols / 2, (j - rows / 2) * 1.8) * 0.09 - t * 0.8);
          v = (v + 4) / 8;

          let a = v * v * v * 0.34; // cubic = only the crests show, so the headline stays readable
          let c = RAMP[Math.min(RAMP.length - 1, (v * RAMP.length) | 0)];

          // click ripples
          for (const r of ripples) {
            const age = (now - r.t0) / 1000;
            const d = Math.hypot(x - r.x, y - r.y);
            const ring = Math.exp(-(((d - age * 520) / 38) ** 2)) * (1 - age / 1.6);
            if (ring > 0.05) {
              a += ring * 0.8;
              if (ring > 0.25) c = CODE[hash(i, j, flick + 7) % CODE.length];
            }
          }

          if (a < 0.03 || c === ' ') continue;
          ctx!.globalAlpha = a > 0.95 ? 0.95 : a;
          ctx!.fillText(c, x, y);
        }
      }
      ctx!.globalAlpha = 1;
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30fps is plenty for ASCII
      last = now;
      draw(now);
    }
    function start() {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function onDown(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // only animate while on screen
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);

    window.addEventListener('pointerdown', onDown, { passive: true });
    document.fonts?.ready.then(resize);

    resize();
    ready = true;

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointerdown', onDown);
    };
  });
</script>

<div class="ascii-bg" aria-hidden="true">
  <canvas bind:this={canvas} style="opacity:{ready ? 1 : 0}"></canvas>
</div>

<style>
  .ascii-bg {
    position: absolute;
    top: 0;
    left: 50%;
    width: 100vw;
    height: 100%;
    transform: translateX(-50%);
    pointer-events: none;
    z-index: 0;
    /* fades out toward the carousel so it never fights with content */
    -webkit-mask-image: linear-gradient(to bottom, #000 45%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 45%, transparent 100%);
  }
  canvas {
    display: block;
    width: 100%;
    height: 100%;
    color: var(--fg);
    transition: opacity 2.2s ease;
  }
</style>