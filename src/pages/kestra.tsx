import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, SlidersHorizontal, Upload } from "lucide-react";
import { useOperatorLang } from "@/lib/operator-lang";

const url = "/templates/kestra/preview";
const dbName = "kike-motion-local-v3";
const fieldsKey = "kestra-client-v3";
type Fields = Partial<Record<"brand" | "title" | "intro" | "phone" | "email", string>>;
async function library(readKey?: string, add?: Record<string, Blob>): Promise<Blob | undefined> {
  const db = await new Promise<IDBDatabase>((resolve,reject)=>{
    const req=indexedDB.open(dbName,1);
    req.onupgradeneeded=()=>req.result.createObjectStore("local");
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
  try {
    return await new Promise<Blob | undefined>((resolve,reject)=>{
      const tx=db.transaction("local",add?"readwrite":"readonly"), table=tx.objectStore("local");
      if(add) for(const [k,v] of Object.entries(add)) table.put(v,k);
      const get=readKey ? table.get(readKey) : undefined;
      tx.oncomplete=()=>resolve(get?.result);
      tx.onabort=()=>reject(tx.error);
      tx.onerror=()=>reject(tx.error);
    });
  } finally { db.close(); }
}

export function KestraCard(){
  const en=useOperatorLang().lang==="en";
  const [cover,setCover]=useState("");
  useEffect(()=>{
    let old="",disposed=false;
    const refresh=()=>{library("cover").then(blob=>{
      if(!blob||disposed)return;
      if(old)URL.revokeObjectURL(old);
      old=URL.createObjectURL(blob);setCover(old);
    }).catch(()=>{})};
    refresh();window.addEventListener("focus",refresh);
    return ()=>{disposed=true;window.removeEventListener("focus",refresh);if(old)URL.revokeObjectURL(old)};
  },[]);
  return <article className="rounded-2xl border border-border/60 bg-card/40 overflow-hidden flex flex-col">
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={en?"Preview Kestra":"Vista previa de Kestra"} className="relative block aspect-[5/3] overflow-hidden" style={{backgroundColor:"#f7f4ee",backgroundImage:"linear-gradient(#1738550b 1px,transparent 1px),linear-gradient(90deg,#1738550b 1px,transparent 1px)",backgroundSize:"21px 21px",color:"#17202d"}}>
      {cover ? <img className="absolute inset-0 h-full w-full object-cover" src={cover} alt="Kestra"/> : <div className="absolute inset-[7%] border border-[#756c5d80] flex flex-col justify-center items-center">
        <span className="font-mono text-[10px] tracking-[.16em] text-[#166d89]">A–01　 /　 30F</span>
        <strong style={{font:"normal clamp(32px,3vw,52px) Georgia",letterSpacing:".09em",margin:"7px 0"}}>KESTRA</strong>
        <span className="font-serif italic text-[#916431] text-base">Residences above the bay</span>
      </div>}
    </a>
    <div className="flex-1 flex flex-col p-5">
      <h3 className="font-display text-lg font-semibold">Kestra</h3>
      <span className="my-2 text-xs text-muted-foreground">Edok Studio · Motion Pro · v3.0.0</span>
      <p className="text-sm mb-5 text-muted-foreground">{en?"Scroll from the waterfront blueprint up 30 floors and into the penthouse.":"Recorra la obra desde el plano junto al mar hasta el penthouse del piso 30."}</p>
      <div className="mt-auto grid grid-cols-2 gap-2 text-sm font-medium">
        <a className="flex rounded-lg items-center justify-center gap-2 bg-primary text-primary-foreground h-9" target="_blank" rel="noopener noreferrer" href={url}>{cover?(en?"View live":"Ver en vivo"):(en?"Open Kestra":"Abrir Kestra")}<ArrowUpRight size={15}/></a>
        <a className="flex rounded-lg items-center justify-center gap-2 border border-border h-9" target="_blank" rel="noopener noreferrer" href={url+"?customize=1"}>{en?"Customize":"Personalizar"}<SlidersHorizontal size={14}/></a>
      </div>
    </div>
  </article>;
}

function saved():Fields {try{return JSON.parse(localStorage.getItem(fieldsKey)||"{}")||{}}catch{return {}}}
const createDocument=()=>'<!doctype html><html lang="en" class="is-loading"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src '+location.origin+' \'unsafe-eval\'; style-src \'unsafe-inline\'; font-src blob:; img-src blob: data:; connect-src blob:"><style>body{margin:0;background:#f7f4ee}</style></head><body><div id="root"></div><script src="/motion-player-v3.js"></script></body></html>';

export default function Kestra(){
  const en=useOperatorLang().lang==="en";
  const t=(a:string,b:string)=>en?a:b;
  const [editing,setEditing]=useState(()=>new URLSearchParams(location.search).get("customize")==="1");
  const [form,setForm]=useState<Fields>(saved);
  const [fields,setFields]=useState<Fields>(saved);
  const [zip,setZip]=useState<Blob>();
  const [status,setStatus]=useState<"check"|"select"|"loading"|"ready">("check");
  const [warning,warn]=useState("");
  const frame=useRef<HTMLIFrameElement>(null);
  const install=useRef(false);
  const pick=(file?:File)=>{
    if(!file)return;
    if(file.size!==187785417){warn(t("Choose the original Kestra v3.0.0 ZIP.","Seleccione el ZIP original de Kestra v3.0.0."));return}
    install.current=true;warn("");setStatus("loading");setZip(file);
  };
  useEffect(()=>{
    let live=true;
    library("package").then(file=>{if(!live)return;setZip(file);setStatus(file?"loading":"select")}).catch(()=>{if(live)setStatus("select")});
    return ()=>{live=false};
  },[]);
  useEffect(()=>{
    if(!zip)return;
    function receive(e:MessageEvent){
      if(!frame.current||e.source!==frame.current.contentWindow)return;
      if(e.data?.type==="motion-ready")frame.current.contentWindow?.postMessage({type:"motion-start",file:zip,fields},"*");
      if(e.data?.type==="motion-error"){
        warn(e.data.message||"Kestra");setStatus("select");setZip(undefined);
      }
      if(e.data?.type==="motion-mounted"){
        clearTimeout(timer);setStatus("ready");
        if(install.current&&zip){
          install.current=false;
          void library(undefined,{package:zip,cover:e.data.cover}).catch(()=>warn(t("Preview only. Free space to save on this browser.","Solo vista previa. Libere espacio para guardar en este navegador.")));
        }
      }
    }
    const timer=window.setTimeout(()=>{warn(t("The viewer could not start. Please reopen Kestra.","No se pudo iniciar el visor. Vuelva a abrir Kestra."));setZip(undefined);setStatus("select")},90000);
    window.addEventListener("message",receive);
    if(frame.current)frame.current.srcdoc=createDocument();
    return ()=>{window.removeEventListener("message",receive);clearTimeout(timer)};
  },[zip,fields,en]);
  const apply=(values:Fields)=>{
    try{localStorage.setItem(fieldsKey,JSON.stringify(values))}catch{warn(t("Storage unavailable.","Almacenamiento no disponible."))}
    if(values!==fields)setStatus("loading");
    setForm(values);setFields(values);setEditing(false);
  };
  return <div className="fixed inset-0 z-50 flex bg-[#f7f4ee] text-[#121e2d]">
    {zip&&<iframe title="Kestra" ref={frame} sandbox="allow-scripts" className="block w-full h-full border-0" />}
    {status!=="ready"&&<div className="absolute inset-0 flex items-center justify-center p-6 overflow-auto" style={{background:"#f7f4ee"}}>
      <div className="w-full max-w-lg border border-[#1e34474d] p-7 sm:p-10">
        <a href="/" className="inline-flex items-center gap-2 text-xs"><ArrowLeft size={16}/>{t("Templates","Plantillas")}</a>
        <div className="mt-10 font-mono text-[11px] tracking-[.14em] text-[#10688d]">EDOK STUDIO　/　MOTION PRO　/　3.0.0</div>
        <h1 style={{font:"normal clamp(44px,6vw,76px) Georgia",margin:"8px 0 16px"}}>Kestra</h1>
        {status==="select"?<>
          <p className="text-sm leading-relaxed mb-5">{t("Choose the original ZIP from Downloads once. Kestra stays in this browser on this device. Your files are never uploaded.","Elija una vez el ZIP original de Descargas. Kestra se guarda en este navegador y en este dispositivo. Sus archivos no se suben a internet.")}</p>
          <label className="relative inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#142539] text-white cursor-pointer overflow-hidden focus-within:ring-2">
            <Upload size={17}/>{t("Choose Kestra ZIP","Elegir ZIP de Kestra")}
            <input type="file" accept=".zip" aria-label="Kestra ZIP" className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" onChange={e=>{pick(e.currentTarget.files?.[0]);e.currentTarget.value=""}}/>
          </label>
          <p className="mt-4 text-xs break-words text-[#495566]">kestra-3.0.0 (1).zip · 179 MB</p>
        </>:<p role="status" className="animate-pulse text-sm">{t("Opening the original scroll sequence…","Abriendo la secuencia original…")}</p>}
      </div>
    </div>}
    {warning&&<div role="alert" className="absolute left-3 bottom-3 p-3 text-sm rounded bg-[#142539] text-white">{warning}</div>}
    {zip&&editing&&status==="ready"&&<aside className="absolute inset-y-0 right-0 w-[min(370px,95vw)] bg-[#fcfaf5] p-6 shadow-2xl overflow-auto">
      <p className="font-mono text-xs tracking-widest">KIKE CODE　 /　 KESTRA</p>
      <h2 className="mt-6 mb-3 text-3xl font-serif">{t("Personalize","Personalizar")}</h2>
      <p className="mb-5 text-sm">{t("Saved on this device. Blank fields keep the original. Booking is a demo.","Se guarda en este dispositivo. Deje el campo vacío para usar el original. Las reservas son de demostración.")}</p>
      <form onSubmit={e=>{e.preventDefault();apply(form)}}>
        {(["brand","title","intro","phone","email"] as const).map((key,i)=><label key={key} className="block text-sm mb-4">{(en?["Brand","Opening headline","Introduction","Phone","Email"]:["Marca","Titular inicial","Introducción","Teléfono","Correo"])[i]}
          <input type={key==="email"?"email":"text"} className="mt-1 w-full bg-white px-3 py-2 border border-[#14253940] rounded" maxLength={key==="intro"?250:key==="email"?100:55} value={form[key]||""} onChange={e=>setForm({...form,[key]:e.target.value})}/>
        </label>)}
        <button type="submit" className="inline-flex justify-center items-center gap-2 w-full rounded bg-[#142539] text-white py-3"><Check size={16}/>{t("Save and preview","Guardar y ver")}</button>
        <button type="button" className="w-full mt-3 p-2 underline" onClick={()=>apply({})}>{t("Restore original","Restaurar original")}</button>
      </form>
    </aside>}
    {zip&&!editing&&status==="ready"&&location.search.includes("customize=1")&&<button className="absolute bottom-5 right-5 bg-[#142539] text-white rounded-full p-3" aria-label={t("Customize","Personalizar")} onClick={()=>setEditing(true)}><SlidersHorizontal size={19}/></button>}
  </div>;
}
