import { useEffect, type RefObject } from "react";

/*
  The hero photo, redrawn by WebGL: a slow haze in the brand's highlight color
  drifts over it, the sky shimmers, the frame follows the pointer a little,
  grain and a vignette sit on top, and as the visitor scrolls the hero away it
  dissolves into an ordered dither of the brand's two colors.

  The <img> underneath stays the real hero: the canvas only fades in over it
  once WebGL has the photo, and any failure (no WebGL, a photo another origin
  will not share, a lost context) leaves the photo showing.
*/

const VERT = "attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";

const FRAG = `precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes, uImg, uFocus, uPointer;
uniform float uTime, uScroll, uIntro;
uniform vec3 uHaze, uDark;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= .5; } return v; }
/* object-fit: cover, keeping the photo's subject (uFocus, its object-position) in frame */
vec2 cover(vec2 uv) {
  float rs = uRes.x / uRes.y, ri = uImg.x / uImg.y;
  vec2 s = rs > ri ? vec2(1., ri / rs) : vec2(rs / ri, 1.);
  return (uv - .5) * s + mix(vec2(.5), uFocus, 1. - s);
}
/* 4x4 Bayer threshold */
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(.5, a.y * .75))); }
float bayer4(vec2 a) { return bayer2(.5 * a) * .25 + bayer2(a); }

void main() {
  vec2 uv = vUv;
  float zoom = 1. + .05 * uScroll + .06 * (1. - uIntro);
  vec2 st = (uv - .5) / zoom + .5 + (uPointer - .5) * vec2(-.012, -.008);
  float sky = smoothstep(.45, .95, uv.y);
  float shimmer = fbm(vec2(st.x * 5., st.y * 9. - uTime * .32));
  st += (shimmer - .5) * vec2(.005, .002) * sky;
  vec3 col = texture2D(uTex, clamp(cover(st), 0., 1.)).rgb;

  float haze = fbm(st * vec2(2., 2.8) + vec2(uTime * .018, uTime * .006));
  col = mix(col, col * .62 + uHaze * .5, haze * .2 * (.35 + sky));
  vec2 sun = vec2(.47, .56) + (uPointer - .5) * .07;
  float d = length((uv - sun) * vec2(uRes.x / uRes.y, 1.));
  col += uHaze * pow(max(0., 1. - d * 1.5), 3.) * .25;

  float dz = smoothstep(.12, .92, uScroll);
  if (dz > 0.) {
    float lum = dot(col, vec3(.299, .587, .114));
    float cell = uRes.x < 700. ? 2. : 3.;
    vec3 dither = lum * 1.15 > bayer4(floor(gl_FragCoord.xy / cell)) ? uHaze : uDark;
    col = mix(col, dither, dz * .92);
  }
  col += (hash(uv * uRes + fract(uTime * 7.) * 91.) - .5) * .045;
  col *= 1. - .22 * pow(length(uv - .5) * 1.25, 2.);
  gl_FragColor = vec4(col, 1.);
}`;

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.trim().replace("#", ""), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** "70% 40%" (CSS object-position) as the shader's focus point; y counts from the bottom. */
function focusPoint(position: string | undefined): [number, number] {
  const [x = 50, y = 50] = (position ?? "").match(/-?\d+(\.\d+)?(?=%)/g)?.map(Number) ?? [];
  return [x / 100, 1 - y / 100];
}

/** Photos the shader may read: same origin, or Supabase Storage (it sends Access-Control-Allow-Origin: *). */
export function shaderCanRead(src: string | undefined): boolean {
  if (!src) return false;
  try {
    const url = new URL(src, window.location.href);
    if (url.origin === window.location.origin) return true;
    const storage = import.meta.env.VITE_SUPABASE_URL as string | undefined;
    return !!storage && url.origin === new URL(storage).origin;
  } catch {
    return false;
  }
}

/**
 * Runs the hero shader on `canvas` over the loaded `img`, and marks `stage`
 * [data-gl] while it draws. Off under reduced motion; paused while the hero is
 * off screen or covered. Give the canvas `key={src}`: a new photo (the editor) gets a fresh canvas and context.
 */
export function useHeroShader(
  stage: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  img: RefObject<HTMLImageElement | null>,
  { src, focus, haze, dark }: { src: string | undefined; focus?: string; haze: string; dark: string },
) {
  useEffect(() => {
    const el = stage.current, cv = canvas.current, im = img.current;
    if (!el || !cv || !im || !shaderCanRead(src) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let stopped = false;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let visible = true;
    const io = new IntersectionObserver((e) => { visible = !!e[0]?.isIntersecting; });
    io.observe(el);
    let tx = 0.5, ty = 0.5;
    const onPointer = (e: PointerEvent) => { tx = e.clientX / window.innerWidth; ty = 1 - e.clientY / window.innerHeight; };

    const start = () => {
      if (stopped) return;
      const gl = cv.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "high-performance" });
      if (!gl || gl.isContextLost() || im.naturalWidth > gl.getParameter(gl.MAX_TEXTURE_SIZE) || im.naturalHeight > gl.getParameter(gl.MAX_TEXTURE_SIZE)) return;
      const g = gl;
      const shader = (type: number, source: string) => {
        const s = g.createShader(type)!;
        g.shaderSource(s, source);
        g.compileShader(s);
        return g.getShaderParameter(s, g.COMPILE_STATUS) ? s : null;
      };
      const vs = shader(g.VERTEX_SHADER, VERT), fs = shader(g.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return;
      const prog = g.createProgram()!;
      g.attachShader(prog, vs);
      g.attachShader(prog, fs);
      g.linkProgram(prog);
      if (!g.getProgramParameter(prog, g.LINK_STATUS)) return;
      g.useProgram(prog);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
      const loc = g.getAttribLocation(prog, "p");
      g.enableVertexAttribArray(loc);
      g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
      const U = (n: string) => g.getUniformLocation(prog, n);
      g.bindTexture(g.TEXTURE_2D, g.createTexture());
      g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true);
      try {
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im);
      } catch {
        return; // a photo its origin will not share: the plain photo stays
      }
      for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.uniform1i(U("uTex"), 0);
      g.uniform2f(U("uImg"), im.naturalWidth, im.naturalHeight);
      g.uniform2f(U("uFocus"), ...focusPoint(focus));
      g.uniform3f(U("uHaze"), ...rgb(haze));
      g.uniform3f(U("uDark"), ...rgb(dark));
      const uRes = U("uRes"), uTime = U("uTime"), uScroll = U("uScroll"), uIntro = U("uIntro"), uPointer = U("uPointer");
      if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true });
      el.setAttribute("data-gl", "");
      let mx = 0.5, my = 0.5, intro = 0;
      const t0 = performance.now();
      const frame = (t: number) => {
        raf = requestAnimationFrame(frame);
        // Off screen, or held still under the statement that has slid over it: nothing to draw.
        if (!visible || window.scrollY > el.offsetTop + el.offsetHeight) return;
        const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.6);
        const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        g.viewport(0, 0, w, h);
        mx += (tx - mx) * 0.05;
        my += (ty - my) * 0.05;
        intro = Math.min(1, intro + 0.012);
        g.uniform2f(uRes, w, h);
        g.uniform1f(uTime, (t - t0) / 1000);
        g.uniform1f(uScroll, Math.min(1, Math.max(0, window.scrollY / window.innerHeight)));
        g.uniform1f(uIntro, 1 - (1 - intro) ** 3);
        g.uniform2f(uPointer, mx, my);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      };
      raf = requestAnimationFrame(frame);
    };

    const onLost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); el.removeAttribute("data-gl"); };
    cv.addEventListener("webglcontextlost", onLost);
    if (im.complete && im.naturalWidth) start();
    else im.addEventListener("load", start, { once: true });

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      im.removeEventListener("load", start);
      cv.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointer);
      el.removeAttribute("data-gl");
    };
  }, [stage, canvas, img, src, focus, haze, dark]);
}
