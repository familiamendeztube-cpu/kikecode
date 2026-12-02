import { useEffect, useRef, useState } from "react";

/** "15+" → { from 0 to 15, then "+" }. Only a plain whole number up to four digits counts up:
 *  "4.9", "1,200", "24/7" or a word stay as written. */
function countable(value: string): { prefix: string; to: number; suffix: string } | null {
  const m = value.match(/^(\D*?)(\d{1,4})(?![\d.,/:])(.*)$/);
  return m ? { prefix: m[1]!, to: Number(m[2]), suffix: m[3]! } : null;
}

/**
 * A stat that counts up from zero the first time it scrolls into view. React
 * owns the text throughout (an edit to the value shows at once); readers get
 * the value itself, never the numbers on the way.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const parts = countable(value);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !parts || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setN(Math.round(parts.to * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
        else setN(null);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // Restart only when the value itself changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  if (!parts || n === null) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      <span aria-hidden="true">{parts.prefix}{n}{parts.suffix}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/**
 * The footer's field of tiles, laid in courses that thin out toward the top,
 * a few in the brand color. Under a pointer they lift and take the brand color.
 * Decorative: hidden from readers, still under reduced motion.
 */
export function Tiles() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const css = getComputedStyle(cv);
    const light = css.getPropertyValue("--paper").trim() || "#F2EEE7";
    const mid = css.getPropertyValue("--paper-2").trim() || "#E7E1D6";
    const accent = css.getPropertyValue("--s-accent").trim() || "#FF5B1F";
    const shade = css.getPropertyValue("--slate").trim() || "#1B2229";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    type Tile = { x: number; y: number; w: number; h: number; s: number; lift: number };
    let W = 0, H = 0, dpr = 1, tiles: Tile[] = [], mx = -999, my = -999, raf = 0;

    const paint = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      let busy = false;
      for (const t of tiles) {
        const dist = Math.hypot(t.x + t.w / 2 - mx, t.y + t.h / 2 - my);
        const target = dist < 150 ? 1 - dist / 150 : 0;
        t.lift += (target - t.lift) * 0.14;
        if (Math.abs(target - t.lift) > 0.003) busy = true;
        const f = t.y / H;
        if (t.s < (1 - f) * 0.9 - 0.05) continue; // courses thin out toward the top
        const y = t.y - t.lift * 12;
        ctx.globalAlpha = Math.min(1, 0.35 + f * 0.9);
        ctx.fillStyle = t.lift > 0.04 || t.s > 0.995 ? accent : t.s > 0.72 ? mid : light;
        ctx.fillRect(t.x, y, t.w, t.h);
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = shade;
        ctx.fillRect(t.x, y + t.h - 4, t.w, 4);
        ctx.globalAlpha = 1;
      }
      raf = busy ? requestAnimationFrame(paint) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      const tw = W < 700 ? 64 : 128, th = W < 700 ? 26 : 40;
      tiles = [];
      for (let r = 0; r <= Math.ceil(H / th); r++) {
        for (let x = -(r % 2) * tw / 2; x < W + tw; x += tw) {
          const s = Math.sin(x * 12.9898 + r * 78.233) * 43758.5453;
          tiles.push({ x, y: r * th, w: tw - 4, h: th - 3, s: s - Math.floor(s), lift: 0 });
        }
      }
      paint();
    };
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      kick();
    };
    const onLeave = () => { mx = my = -999; kick(); };
    if (!still) {
      cv.addEventListener("pointermove", onMove);
      cv.addEventListener("pointerleave", onLeave);
    }
    const ro = new ResizeObserver(build);
    ro.observe(cv);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return <canvas ref={ref} className="shingles" aria-hidden="true" />;
}
