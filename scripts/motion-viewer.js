// Local, sandboxed motion viewer. No Edok files are shipped with Kike Code.
// Run scripts/build-motion.sh to regenerate the browser bundle.
import React from "react";
import {createRoot} from "react-dom/client";
import * as jsx from "react/jsx-runtime";
import * as THREE from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Matter from "matter-js";
import {unzipSync,strFromU8} from "fflate";
import {transform} from "sucrase";
const dynamic=fn=>{const Component=React.lazy(fn);return props=>React.createElement(React.Suspense,{fallback:null},React.createElement(Component,props))};
const libs={react:React,"react/jsx-runtime":jsx,three:THREE,"three/examples/jsm/environments/RoomEnvironment.js":{RoomEnvironment},"next/dynamic":dynamic,gsap:gsap,"gsap/ScrollTrigger":{ScrollTrigger},lenis:Lenis,"matter-js":Matter};
const notify=(type,extra={})=>parent.postMessage({type,...extra},"*");
const fail=err=>{console.error("Motion viewer",err);notify("motion-error",{message:String(err?.message||err).slice(0,140)})};
window.addEventListener("error",e=>fail(e.error||e.message));
window.addEventListener("unhandledrejection",e=>fail(e.reason));
let running=false;
window.addEventListener("message", async e=>{
 if(running||e.source!==parent||e.data?.type!=="motion-start"||!(e.data.file instanceof Blob))return;
 running=true;
 try{
 const raw=await e.data.file.arrayBuffer();
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",raw)),x=>x.toString(16).padStart(2,"0")).join("");
 if(digest!=="8590763c222947a6899723d6bfd0b9d374ed8cfa42cff4576cf9058a2c6e75be")throw Error("Select the original Kestra v3.0.0 ZIP from Edok.");
 const files=unzipSync(new Uint8Array(raw),{filter:entry=>/^(app\/|components\/|public\/frames\/|site\.config\.ts$|story\.config\.ts$)/.test(entry.name)&&!entry.name.endsWith("/")});
 const asText=name=>strFromU8(files[name]);
 const objectUrl=(name,type)=>URL.createObjectURL(new Blob([files[name]],{type}));
 const fonts=[["Cormorant","cormorant-garamond","normal","300 700"],["Cormorant","cormorant-garamond","italic","300 700"],["Manrope","manrope","normal","200 800"],["JetBrains","jetbrains-mono","normal","100 800"]].map(([family,slug,style,weight])=>`@font-face{font-family:${family};src:url(${objectUrl("app/fonts/"+slug+"-latin-wght-"+style+".woff2","font/woff2")}) format("woff2");font-weight:${weight};font-style:${style};font-display:swap}`).join("");
 const css=document.createElement("style");
 css.textContent=fonts+":root{--font-body:Manrope;--font-mono:JetBrains;--font-display:Cormorant}"+asText("app/globals.css");
 document.head.append(css);
 const cache=Object.create(null), urls=new Map();
 function lib(key,from=""){
   if(Object.hasOwn(libs,key))return libs[key];
   const path=key.startsWith("@/")?key.slice(2):new URL(key,"https://local.invalid/"+from).pathname.slice(1);
   const name=[path,path+".ts",path+".tsx"].find(n=>Object.hasOwn(files,n));
   if(!name)throw Error("Missing module "+path);
   if(cache[name])return cache[name];
   const out=cache[name]={};
   const code=transform(asText(name),{transforms:["typescript","jsx","imports"],jsxRuntime:"automatic",production:true,filePath:name}).code;
   new Function("require","exports","process",code)(id=>lib(id,name),out,{env:{NODE_ENV:"production"}});
   if(name==="components/storyMath.ts")out.framePathFor=(pattern,index)=>{
     const p="public"+pattern.replace("{i}",String(index).padStart(4,"0"));
     if(!urls.has(p))urls.set(p,objectUrl(p,"image/avif"));
     return urls.get(p);
   };
   return out;
 }
 const site=lib("@/site.config").site,story=lib("@/story.config").story;
 const fields=e.data.fields||{};
 const patch=obj=>{for(const k of Object.keys(obj)){
   const value=obj[k];
   if(typeof value==="string")obj[k]=value.replaceAll("Kestra",()=>fields.brand||"Kestra").replaceAll("hello@kestra.example",()=>fields.email||"hello@kestra.example").replaceAll("+00 000 000 000",()=>fields.phone||"+00 000 000 000");
   else if(value&&typeof value==="object")patch(value);
 }};
 patch(site);patch(story);
 if(fields.title)story.chapters[0].title=fields.title;
 if(fields.intro)story.chapters[0].body=fields.intro;
 const Page=lib("@/app/page").default;
 createRoot(document.getElementById("root")).render(React.createElement(Page));
 notify("motion-mounted",{cover:new Blob([files["public/frames/hq/f_0136.avif"]],{type:"image/avif"})});
 }catch(err){fail(err)}
});
notify("motion-ready");
