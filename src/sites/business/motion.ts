import { useEffect } from "react";
import type Lenis from "lenis";

/*
  The shared site's motion. Markup opts in with data attributes and this only
  sets attributes and CSS custom properties on nodes React draws, never their
  text or class names, so an inline edit or a language switch re-renders
  cleanly over it (see site.css for what each attribute does).

    [data-reveal] [data-mask]  fade up / unmask the first time they scroll into view
    [data-zoom]                the bleed photo settles from 112% to 100% as it scrolls in
    [data-draw]                an SVG path (pathLength 1) draws itself as the process steps arrive
    [data-fit] --fit           a heading with a word too wide for its column shrinks to fit it
*/

/** The page's smooth scroller, while one runs (a mouse, and motion allowed). */
let lenis: Lenis | null = null;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function flag(el: HTMLElement, name: string, on: boolean) {
  if (on) el.setAttribute(name, "");
  else el.removeAttribute(name);
}

/** Glides to an in-page anchor below the fixed header: through Lenis when it runs. */
export function scrollToHash(hash: string) {
  const target = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
  if (!target) return;
  const root = target.closest<HTMLElement>(".bz");
  const below = root ? parseFloat(getComputedStyle(root).getPropertyValue("--pv")) + (root.querySelector<HTMLElement>(".nav")?.offsetHeight ?? 0) : 0;
  // force: a menu that just closed may not have let go of the page yet.
  if (lenis) lenis.scrollTo(target, { offset: -below, duration: 1.2, force: true });
  else target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}

/** Every scroll-driven effect on the shared site, set up once on its root element. */
export function useSiteMotion(root: HTMLElement | null) {
  useEffect(() => {
    if (!root) return;
    const reduce = reducedMotion();
    if (!reduce) root.setAttribute("data-motion", "");
    // Two frames: the hero's hidden first state paints before its lines rise in.
    let ready = requestAnimationFrame(() => { ready = requestAnimationFrame(() => root.setAttribute("data-ready", "")); });

    /* reveals */
    const shown = (el: Element) => el.setAttribute("data-in", "");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        shown(e.target);
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    // A clip-path inset(0 0 100% 0) box shows nothing, so its parent tells when it is on screen.
    const masks = new Map<Element, Element>();
    const mio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const mask = masks.get(e.target);
        if (mask) shown(mask);
        masks.delete(e.target);
        mio.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    let zooms: HTMLElement[] = [];
    let draws: SVGPathElement[] = [];
    const scan = () => {
      root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => (reduce ? shown(el) : io.observe(el)));
      root.querySelectorAll("[data-mask]:not([data-in])").forEach((el) => {
        if (reduce || !el.parentElement) return shown(el);
        masks.set(el.parentElement, el);
        mio.observe(el.parentElement);
      });
      zooms = [...root.querySelectorAll<HTMLElement>("[data-zoom]")];
      draws = [...root.querySelectorAll<SVGPathElement>("[data-draw]")];
      onScroll();
      fit();
    };

    /* headings: a word wider than its column shrinks the heading (site.css), never breaks */
    const fit = () => {
      const els = [...root.querySelectorAll<HTMLElement>("h1, h2, h3, blockquote, .mark b")];
      for (const el of els) el.removeAttribute("data-fit");
      const wide = els.filter((el) => el.scrollWidth > el.clientWidth + 1)
        .map((el) => ({ el, need: el.scrollWidth, size: parseFloat(getComputedStyle(el).fontSize) }));
      // The flag first: it lifts a max-width set in ch, which would shrink along with the type.
      for (const { el, size } of wide) {
        el.style.setProperty("--fit", `${size}px`);
        el.setAttribute("data-fit", "");
      }
      for (const { el, need, size } of wide) {
        const k = (el.clientWidth / need) * 0.98;
        el.style.setProperty("--fit", `${Math.floor(size * Math.min(1, Math.max(k, 0.5)))}px`);
        if (k < 0.5) el.setAttribute("data-fit", "wrap"); // a pasted link or the like: wrap it instead
      }
    };

    /* scroll state */
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      flag(root, "data-scrolled", y > 40);
      flag(root, "data-solid", y > vh * 0.85);
      flag(root, "data-callbar", y > vh * 0.5);
      for (const el of zooms) {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) el.style.setProperty("--zoom", reduce ? "1" : String(1.12 - 0.12 * clamp01(1 - r.top / vh)));
      }
      for (const path of draws) {
        const box = path.ownerSVGElement?.getBoundingClientRect();
        const p = reduce || !box ? 1 : clamp01((vh * 0.9 - box.top) / (vh * 0.6));
        path.style.strokeDashoffset = `${1 - p}`;
      }
    };

    // New sections and new words (a language switch, a step, an inline edit) get their reveals
    // and fitted headings too, as does any resize: the window, a scrollbar, the display font arriving.
    let queued = 0;
    const later = () => {
      if (!queued) queued = requestAnimationFrame(() => { queued = 0; scan(); });
    };
    const mo = new MutationObserver(later);
    mo.observe(root, { childList: true, subtree: true, characterData: true });
    const ro = new ResizeObserver(later);
    ro.observe(root);
    scan();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* in-page links glide below the fixed header */
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = a?.getAttribute("href");
      if (!a || !hash || hash.length < 2 || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!document.querySelector(hash)) return;
      e.preventDefault();
      scrollToHash(hash);
    };
    root.addEventListener("click", onClick);

    /* smooth wheel scrolling, as the design has it: a mouse, and motion allowed */
    let cancelled = false;
    let frame = 0;
    let lockWatch: MutationObserver | null = null;
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      void import("lenis").then(({ default: LenisClass }) => {
        if (cancelled) return;
        // Nested scrollers (the editor's panel, a chat, a dialog) keep their own native scroll.
        const smooth = new LenisClass({ lerp: 0.11, smoothWheel: true, allowNestedScroll: true });
        lenis = smooth;
        const tick = (t: number) => { smooth.raf(t); frame = requestAnimationFrame(tick); };
        frame = requestAnimationFrame(tick);
        // A Radix dialog (the menu, a photo, the editor) locks the page: Lenis holds still with it.
        const sync = () => (document.body.hasAttribute("data-scroll-locked") ? smooth.stop() : smooth.start());
        lockWatch = new MutationObserver(sync);
        lockWatch.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });
        sync();
      });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(ready);
      cancelAnimationFrame(queued);
      cancelAnimationFrame(frame);
      io.disconnect();
      mio.disconnect();
      mo.disconnect();
      lockWatch?.disconnect();
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      root.removeEventListener("click", onClick);
      lenis?.destroy();
      lenis = null;
      for (const name of ["data-motion", "data-ready", "data-scrolled", "data-solid", "data-callbar"]) root.removeAttribute(name);
    };
  }, [root]);
}
