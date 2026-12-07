import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Text, type SiteProps } from "./ui";
import { drawBuild } from "./architecture";
import "./altamar.css";

// Work in CSS pixels. The card uses one still frame, the viewer draws only on demand.
function useScene(home: boolean, poster: boolean) {
  const section = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const el = section.current, surface = canvas.current;
    if (!el || !surface) return;
    const c = surface.getContext("2d", { alpha: false });
    if (!c) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let handle = 0, last = -1, prev = -1;
    const render = () => {
      handle = 0;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const w = surface.clientWidth, h = surface.clientHeight;
      if (!w || !h) return;
      const top = surface.parentElement?.getBoundingClientRect().top ?? 0;
      const amount = (top - rect.top) / Math.max(1, rect.height - h);
      const t = poster ? .93 : reduce.matches ? 1 : Math.min(1, Math.max(0, amount));
      const pixelRatio = Math.min(window.devicePixelRatio || 1, poster ? 1 : 1.7, Math.sqrt(2800000 / (w*h)));
      const width = Math.round(w*pixelRatio), height = Math.round(h*pixelRatio);
      if (width !== surface.width || height !== surface.height) {
        surface.width = width; surface.height = height;
      } else if (Math.abs(t-last) < .00045) return;
      c.setTransform(width/w,0,0,height/h,0,0);
      drawBuild(c,w,h,t,home);
      last=t;
      if (poster) return;
      const stage = t < .16 ? 0 : t < .51 ? 1 : t < .79 ? 2 : 3;
      if (stage !== prev) { setPhase(stage); prev=stage; }
      el.style.setProperty("--built", String(t));
      const counter = el.querySelector("[data-level]");
      if (counter) {
        const u=Math.min(1,t*1.19);
        counter.textContent=String(home ? Math.round(t*100) : 4+Math.round(22*u*u*(3-2*u))).padStart(2,"0");
      }
    };
    const request = () => { if (!handle) handle = requestAnimationFrame(render); };
    const resize = new ResizeObserver(request);
    resize.observe(surface); resize.observe(el);
    const observer = new IntersectionObserver(request);
    observer.observe(el);
    if (!poster) window.addEventListener("scroll", request, {capture:true,passive:true});
    reduce.addEventListener("change",request);
    request();
    return () => {
      observer.disconnect(); resize.disconnect(); cancelAnimationFrame(handle);
      window.removeEventListener("scroll", request, true);
      reduce.removeEventListener("change",request);
    };
  },[home,poster]);
  return {section, canvas, phase};
}

export function AltamarCover() {
  const {section,canvas} = useScene(false,true);
  return <div ref={section} className="absolute inset-0 bg-slate-800">
    <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 w-full h-full"/>
    <span className="absolute left-5 top-5 font-mono text-[11px] text-white tracking-[.16em] border-b border-white/60 pb-1">01 / 02　↓ SCROLL</span>
  </div>;
}

export function BuildScene({site,home=false}:{site:SiteProps;home?:boolean}) {
  const { t,lang,brand }=site;
  const {section,canvas,phase}=useScene(home,false);
  const en = lang === "en";
  const tr = (a:string,b:string)=>en?a:b;
  const labels=home
    ? (en?["Site layout","Concrete frame","Walls & glazing","Pool & garden"]:["Replanteo","Estructura","Muros y vidrio","Piscina y jardín"])
    : (en?["Elevation","Rising floors","Facade","Evening lights"]:["Alzado","Plantas","Fachada","Iluminación"]);
  const Heading = home ? "h2" : "h1";
  return <div ref={section} className={"am-track"+(home?" am-house":"")} id={home?"villa":"top"}>
    <div className="am-stage">
      <canvas ref={canvas} role="img" aria-label={home?tr("Construction of a two-story pool house","Construcción de una casa de dos plantas con piscina"):tr("A waterfront tower rising from its architectural outline","Una torre frente al mar que se construye sobre su plano")}/>
      <div className="am-shade"/>
      <div className="am-intro">
        <div className="am-kicker"><i/>{home?tr("02 / The residence","02 / La residencia"):<Text path={["content",lang,"hero","eyebrow"]} value={t.hero.eyebrow}/>}</div>
        <Heading className="am-heading">
          {home ? <>{tr("A home,","Una casa,")}<br/><em>{tr("step by step.","paso a paso.")}</em></> : <>
            <Text path={["content",lang,"hero","title1"]} value={t.hero.title1}/>{" "}
            <em><Text path={["content",lang,"hero","title2"]} value={t.hero.title2}/></em>
          </>}
        </Heading>
        <div className="am-place">{brand.name} <span> / </span> {brand.city}</div>
        <div className="am-actions">
          <a className="am-cta" href="#contact">{home ? tr("Request a quote","Solicitar cotización") : t.hero.cta1}<ArrowUpRight size={18}/></a>
          {!home && <a className="am-jump" href="#villa">{tr("View house","Ver la casa")}<ArrowDown size={15}/></a>}
        </div>
      </div>
      <div className="am-rail">
        <div className="am-hint"><ArrowDown size={16}/>{tr("Scroll to build","Deslice para construir")}</div>
        <div className="am-meter"><span/></div>
        <div className="am-foot">
          <div className="am-phases">{labels.map((label,i)=><span key={i} data-lit={i<=phase} aria-current={i===phase?"step":undefined}>0{i+1} <b>{label}</b></span>)}</div>
          <div className="am-count">{home ? "" : tr("Floor ","Planta ")}<span data-level/>{home?"%":" / 26"}</div>
        </div>
      </div>
    </div>
  </div>;
}
