// X’O Beauty Spa. Timeline adapted from Edok Studio's Aurelle Scroll Story.
// Screen-space compositor so the same motion works on phones without WebGL.
(() => {
const assets={
 "bottle-closed": {
  "src": "img/bottle-closed.webp",
  "w": 1024,
  "h": 1536
 },
 "bottle-open": {
  "src": "img/bottle-open.webp",
  "w": 1024,
  "h": 1536
 },
 "dropper": {
  "src": "img/dropper.webp",
  "w": 1024,
  "h": 1536
 },
 "drop-hanging": {
  "src": "img/drop-hanging.webp",
  "w": 1024,
  "h": 1536
 },
 "bottleSpace": {
  "w": 1024,
  "h": 1536,
  "baseY": 1412,
  "centerX": 516.7456140350877,
  "collarTop": 339,
  "neckY": 578,
  "rimY": 392,
  "pipetteTipY": 1206,
  "hangingDrop": {
   "cx": 514.5498436957276,
   "cy": 1246.7777005904827,
   "w": 53,
   "h": 74
  }
 },
 "drop": {
  "src": "img/drop.webp",
  "w": 625,
  "h": 1075
 },
 "splash": {
  "src": "img/splash.webp",
  "w": 1437,
  "h": 792
 },
 "droplet-1": {
  "src": "img/droplet-1.webp",
  "w": 576,
  "h": 576
 },
 "droplet-2": {
  "src": "img/droplet-2.webp",
  "w": 347,
  "h": 340
 },
 "droplet-3": {
  "src": "img/droplet-3.webp",
  "w": 344,
  "h": 343
 },
 "droplet-4": {
  "src": "img/droplet-4.webp",
  "w": 296,
  "h": 295
 },
 "dropletCount": 7,
 "plinth": {
  "src": "img/travertino.webp",
  "w": 2560,
  "h": 1441,
  "plinthTop": {
   "x": 0.7129186602870813,
   "y": 0.6248671625929861
  },
  "plinthWidth": 0.37200956937799046
 },
 "texture": {
  "src": "img/texture.webp",
  "w": 1672,
  "h": 941
 }
};
const BS = assets.bottleSpace;
const PH = {
 swapToOpen:[0.035,0.10], lift:[0.086,0.296], carry:[0.286,0.42],
 swell:[0.36,0.45], fall:[0.45,0.555], toLiquid:[0.45,0.552],
 ripple:[0.555,0.77], splash:[0.555,0.725], toPlinth:[0.707,0.825],
 bloom:[0.75,0.958], labels:[0.88,0.96]
};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const range=(p,r)=>clamp((p-r[0])/(r[1]-r[0]));
const easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const easeOut=t=>1-Math.pow(1-t,3),easeIn=t=>t*t;
const IMG = {
  plinth: assets["plinth"],
  closed: assets["bottle-closed"],
  open: assets["bottle-open"],
  dropper: assets["dropper"],
  hanging: assets["drop-hanging"],
  drop: assets["drop"],
  splash: assets["splash"],
  texture: assets["texture"],
  lashes:{src:'estudio/5.jpg',w:579,h:596},
  lips:{src:'estudio/microlips.webp',w:900,h:1600},
  face:{src:'estudio/limpieza-profunda.webp',w:1028,h:1600},
  d1: assets["droplet-1"],
  d2: assets["droplet-2"],
  d3: assets["droplet-3"],
  d4: assets["droplet-4"],
};

const INGREDIENTS = [
  {id:"memory lashes",img:"lashes",x:-200,y:425,size:501,rot:-.19,depth:1,delay:.01},
  {id:"memory lips",img:"lips",x:1180,y:578,size:463,rot:.17,depth:.8,delay:.06},
  {id:"memory face",img:"face",x:-110,y:1076,size:421,rot:.13,depth:1.2,delay:.11},
  { id: "d1", img: "d1", label: "droplets", x: 1150, y: 1190, size: 175, rot: 0, depth: 1.4, delay: 0.12 },
  { id: "d2", img: "d2", x: 1390, y: 960, size: 100, rot: 0, depth: 0.7, delay: 0.16 },
  { id: "d3", img: "d3", x: 880, y: 230, size: 78, rot: 0, depth: 0.5, delay: 0.2 },
  { id: "d4", img: "d4", x: -520, y: 840, size: 92, rot: 0, depth: 0.9, delay: 0.18 },
];

const q=s=>document.querySelector(s), stage=q('.stage'), container=q('#scene'), hero=q('#inicio');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
const chapterEls=Array.from(document.querySelectorAll('.chapter'));
const stops=[0,.36,.626,.965];
let current=0,frame=0,target=0,p=0,span=0;
const pointer={x:0,y:0},aim={x:0,y:0};
class HeroScene {
 constructor(){
   this.layers={}; this.L={};
   const layer=(name,asset)=>{
     const el=document.createElement(asset?'img':'div');
     if(asset){el.alt='';el.src=asset.src;el.draggable=false;}
     el.className='layer '+name;
     this.layers[name]=el;container.appendChild(el);
     return el;
   };
   layer('bg',IMG.plinth);
   // The light follows the camera so it stays on the glass throughout the story.
   layer('bounce');layer('cast');layer('shadow');layer('caustic');
   layer('closed',IMG.closed);layer('open',IMG.open);
   layer('dropper',IMG.dropper);layer('hanging',IMG.hanging);
   // A curved, foil-edged label stays fixed to both bottle states.
   layer('brand-label').innerHTML=`<svg viewBox="0 0 1024 1536" aria-hidden="true">
   <defs><linearGradient id="pearl" x1="0%" x2="100%">
   <stop offset="0%" stop-color="#b88c54"/><stop offset="4%" stop-color="#f1d9a8"/><stop offset="14%" stop-color="#f8ecd6"/><stop offset="34%" stop-color="#fffbf3"/><stop offset="54%" stop-color="#fff8e9"/><stop offset="76%" stop-color="#f6e6cb"/><stop offset="92%" stop-color="#e3cda7"/><stop offset="100%" stop-color="#b28d5e"/></linearGradient></defs>
   <path d="M287 771Q509 809 752 771L752 1082Q515 1129 287 1082Z" fill="url(#pearl)" stroke="#b08955" stroke-width="2"/>
   <g fill="none" stroke="#ac8754" stroke-width="2.6"><path d="M293 784Q515 822 746 784M293 1069Q515 1116 746 1069"/></g>
   <g text-anchor="middle" fill="#4b2c20"><text x="516" y="946" font-family="Cormorant, Georgia, serif" font-size="158" font-weight="500" letter-spacing="-7">X’O</text>
   <text x="519" y="1000" font-family="Inter, sans-serif" font-size="26" font-weight="500" letter-spacing="7">BEAUTY SPA</text>
   <path d="M519 1021Q520 1042 539 1043Q520 1044 519 1065Q517 1045 499 1043Q517 1042 519 1021Z" fill="#98703e"/></g></svg>`;
   layer('glass-light');layer('collar-light');layer('catchlight');
   this.ingredientLayers=INGREDIENTS.map(cfg=>({cfg,mesh:layer(cfg.id,IMG[cfg.img])}));
   layer('liquid',IMG.texture);
   this.rings=Array.from({length:3},()=>layer('ripple'));
   layer('splash',IMG.splash);layer('drop',IMG.drop);
 }
 resize(w,h) {
   this.w=w;this.h=h;this.portrait=w/h<.94 || w<690 && h>w;
   const mob=this.portrait,short=h<690;
   const bh=mob?Math.min(h*.56,Math.max(w*1.23,h*.51)):h*1.105;
   const bw=mob?Math.max(w*1.86,bh*1.9):Math.max(w*1.043,Math.min(w*1.25,bh*1.71));
   const x=mob?w*.5:w*.716, y=mob?h*(short?.809:.812):h*.694;
   const bx=x-bw*.705, by=y-bh*.606;
   this.L.bg={x:bx,y:by,w:bw,h:bh};
   this.L.plinth={x,y};
   this.kBase=mob?Math.min(h*(short?.292:.318),w*.795)/1342:Math.min(h*.548,w*.44)/1342;
   container.classList.toggle('portrait',mob);
 }
 bs(x,y){return {x:this.L.plinth.x+(x-BS.centerX)*this.L.k,y:this.L.plinth.y+(y-BS.baseY)*this.L.k}}
 place(el,x,y,w,h,a,ang=0){
   if(a<=.001){if(!el.hidden)el.hidden=true;return;}
   if(el.hidden)el.hidden=false;
   const st=el.style;
   st.width=w+'px';st.height=h+'px';
   st.transform='translate3d('+(x-w/2)+'px,'+(y-h/2)+'px,0) rotate('+ang+'rad)';
   st.opacity=Math.min(1,a);
 }
 update(p,time,pointer,reduced){
    const { w, h } = this;
    // Keep the extended pipette clear of copy and controls on portrait screens.
    const pullback = p < PH.fall[1] ? easeInOut(range(p, PH.lift)) : 0;
    const k = this.L.k = this.kBase*(1-pullback*(this.portrait?.286:.166));
    const ptr = reduced ? { x: 0, y: 0 } : pointer;

    // ---- phases
    const swap = easeInOut(range(p, PH.swapToOpen));
    const lift = easeInOut(range(p, PH.lift));
    const carry = easeInOut(range(p, PH.carry));
    const swell = easeOut(range(p, PH.swell));
    const fallT = range(p, PH.fall);
    const toLiquid = easeInOut(range(p, PH.toLiquid));
    const rippleT = range(p, PH.ripple);
    const splashT = range(p, PH.splash);
    const back = easeInOut(range(p, PH.toPlinth));
    const bloom = range(p, PH.bloom);
    

    const afterImpact = p >= PH.fall[1];
    // stage visibility: fades out into the liquid, fades back in for the last chapter
    const stageOpacity = afterImpact ? back : 1 - toLiquid;
    const liquidOpacity = afterImpact ? 1 - back : toLiquid;

    // ---- dropper path in bottle-space units
    const liftAmount = BS.pipetteTipY - BS.rimY + 130;
    const carryX = this.portrait ? -365 : -390;
    const dropperDX = carryX * carry;
    const dropperDY = -liftAmount * lift + 280 * carry;
    // camera tilts up while the dropper rises, then settles
    const panY = (lift * (this.portrait ? 429 : 515) - carry * 196) * k * (afterImpact ? 0 : 1);
    const tip = { x: BS.centerX + dropperDX, y: BS.pipetteTipY + dropperDY };

    // stage zoom: dolly in toward the drop as it falls; gentle settle when the stage returns
    let zoom = 1;
    let focus = this.bs(tip.x, tip.y);
    focus.y += panY;
    if (!afterImpact) zoom = 1 + toLiquid * (this.portrait ? .12 : .55);
    else {
      zoom = 1 + (1 - back) * 0.12;
      focus = { x: this.L.plinth.x, y: this.L.plinth.y - 200 * k };
    }
    const px = ptr.x * 10;
    const py = ptr.y * 6;
    const S = (sx, sy, depth = 1) => ({
      x: focus.x + (sx - focus.x) * zoom + px * depth,
      y: focus.y + (sy + (afterImpact ? 0 : panY) - focus.y) * zoom + py * depth,
    });

    // ---- background
    {
      const b = this.L.bg;
      const o = S(b.x, b.y, 0.6);
      const W=b.w*zoom,H=b.h*zoom;
      this.place(this.layers.bg,o.x+W/2,o.y+H/2,W,H,stageOpacity);
    }

    // ---- bottle
    const bottleH = 1536 * k * zoom;
    const bottleW = 1024 * k * zoom;
    const showOpen = swap > 0 && !afterImpact;
    const bc = S(this.bs(512, 768).x, this.bs(512, 768).y, 0.6);
    this.place(this.layers.closed, bc.x, bc.y, bottleW, bottleH, stageOpacity * (afterImpact ? 1 : 1 - swap));
    this.place(this.layers.open, bc.x, bc.y, bottleW, bottleH, stageOpacity * (showOpen ? swap : 0));
    const sh = S(this.bs(BS.centerX, BS.baseY - 4).x, this.bs(BS.centerX, BS.baseY - 4).y, 0.6);
    const unit=k*zoom;
    this.place(this.layers.bounce,bc.x-60*unit,bc.y-122*unit,1540*unit,1690*unit,stageOpacity*.87);
    this.place(this.layers.cast,sh.x+237*unit,sh.y-12*unit,842*unit,83*unit,stageOpacity*.49,-.029);
    this.place(this.layers.shadow, sh.x, sh.y-4*unit, 605*unit, 67*unit, stageOpacity*.96);
    this.place(this.layers.caustic,sh.x+31*unit,sh.y+15*unit,372*unit,36*unit,stageOpacity*.77);
    // ---- dropper (+ hanging drop)
    const dc = S(this.bs(512 + dropperDX, 768 + dropperDY).x, this.bs(512 + dropperDX, 768 + dropperDY).y, 0.6);
    this.place(this.layers.dropper, dc.x, dc.y, bottleW, bottleH, stageOpacity * (showOpen ? swap : 0));
    const rim = S(this.bs(0, BS.rimY).x, this.bs(0, BS.rimY).y, 0.6);
    const outside=clamp((rim.y-dc.y+bottleH/2)/bottleH)*100;
    this.layers.dropper.style.maskImage=carry>.01?'none':'linear-gradient(black '+outside+'%,#0004 '+(outside+1)+'%)';
    this.place(this.layers['brand-label'], bc.x, bc.y, bottleW, bottleH,stageOpacity);

    const lightX=ptr.x*6.5+(afterImpact?0:lift*5);
    const glass=this.layers['glass-light'],gold=this.layers['collar-light'];
    this.place(glass,bc.x,bc.y,bottleW,bottleH,stageOpacity);
    this.place(gold,dc.x,dc.y,bottleW,bottleH,stageOpacity);
    glass.style.setProperty('--shift',lightX+'%');
    gold.style.setProperty('--shift',lightX*.73+'%');
    this.place(this.layers.catchlight,bc.x-157*unit,bc.y-130*unit,120*unit,120*unit,stageOpacity*.93);
    const hd = BS.hangingDrop;
    const swellScale = 0.55 + swell * 0.6;
    // hanging drop scales from its neck (top) so it grows downward
    const neckBS = { x: hd.cx + dropperDX, y: BS.pipetteTipY + dropperDY };
    const neck = S(this.bs(neckBS.x, neckBS.y).x, this.bs(neckBS.x, neckBS.y).y, 0.6);
    const hangW = bottleW * swellScale;
    const hangH = bottleH * swellScale;
    // the hanging-drop layer is a full bottle-space canvas; offset so the neck stays put
    const hangCx = neck.x + (512 - hd.cx) * k * zoom * swellScale;
    const hangCy = neck.y + (768 - BS.pipetteTipY) * k * zoom * swellScale;
    const hangVisible = showOpen && p < PH.fall[0] ? range(p, [PH.lift[1] - 0.02, PH.lift[1] + 0.015]) : 0;
    this.place(this.layers.hanging, hangCx, hangCy, hangW, hangH, stageOpacity * hangVisible);

    // ---- falling drop (screen space)
    const dropW0 = hd.w * k * swellScale * 1.25;
    // the impact point is where the carried dropper's tip ends up (the zoom is centred on it)
    const impact = {
      x: this.portrait ? w * 0.5 : this.bs(hd.cx + carryX, 0).x,
      y: this.portrait ? h * 0.79 : h * 0.70,
    };
    {
      const startZoomed = { x: neck.x, y: neck.y + (hd.h * 0.5) * k * zoom * swellScale };
      if (fallT > 0 && !afterImpact) {
        const t = easeIn(fallT);
        const x = lerp(startZoomed.x, impact.x, t);
        const y = lerp(startZoomed.y, impact.y, t);
        const dw = dropW0 * zoom;
        const stretch = 1 + fallT * 0.35;
        const dh = (dw * IMG.drop.h) / IMG.drop.w;
        this.place(this.layers.drop, x, y, dw / Math.sqrt(stretch), dh * stretch * 0.82, 1);
      } else this.place(this.layers.drop, 0, 0, 1, 1, 0);
    }
    const imp = impact;

    // ---- liquid + ripple
    {
      this.place(this.layers.liquid,w/2,h/2,w,h,liquidOpacity);
      this.rings.forEach((ring,i)=>{
        let t=clamp((rippleT-.095*i)/.73);
        let diameter=w*(.12+easeOut(t)*1.12);
        this.place(ring,imp.x,imp.y,diameter,diameter*.32,liquidOpacity*.72*Math.sin(t*Math.PI)*(1-t));
      });
    }

    // ---- splash crown
    {
      const s = easeOut(splashT);
      const sw = (this.portrait ? w * 0.95 : Math.min(w * 0.42, h * 0.8)) * (0.55 + 0.5 * s);
      const shh = (sw * IMG.splash.h) / IMG.splash.w;
      const a = splashT <= 0 || splashT >= 1 ? 0 : Math.min(1, splashT / 0.12) * (1 - Math.max(0, (splashT - 0.45) / 0.55));
      // the pool's centre sits ~70% down the splash image
      this.place(this.layers.splash, imp.x, imp.y - shh * 0.2, sw, shh, a * liquidOpacity);
    }

    // ---- ingredients
    
    const origin = { x: imp.x, y: imp.y };
    for (const { cfg, mesh } of this.ingredientLayers) {
      const t = clamp((bloom - cfg.delay) / (1 - cfg.delay - 0.05));
      const e = easeOut(t);
      // narrow screens: pull the ingredients in toward the bottle and shrink them a little
      const spread = this.portrait ? 0.81 : 0.92;
      const rest = this.bs(BS.centerX + (cfg.x - BS.centerX) * spread, cfg.y);
      const floatY = reduced ? 0 : Math.sin(time * 0.9 + cfg.depth * 3) * 5 * cfg.depth;
      const floatR = reduced ? 0 : Math.sin(time * 0.6 + cfg.depth * 5) * 0.03;
      const restS = S(rest.x, rest.y + floatY, cfg.depth);
      const x = lerp(origin.x, restS.x, e);
      const y = lerp(origin.y, restS.y, e) - Math.sin(e * Math.PI) * h * 0.08;
      const img = IMG[cfg.img];
      const iw = cfg.size * (this.portrait ? 0.78 : 0.88) * k * zoom * lerp(0.25, 1, e);
      const ih=cfg.id.startsWith("memory")?iw:(iw*img.h)/img.w;
      const op = afterImpact ? Math.min(1, t * 3) * stageOpacity : 0;
      this.place(mesh, x, y, iw, ih, op, lerp(cfg.rot - 0.9, cfg.rot, e) + floatR);

    }

  }
}
const scene=new HeroScene();
function chapter(n){
 if(current===n)return;
 current=n;
 chapterEls.forEach((el,i)=>{
   el.classList.toggle('active',i===n);el.inert=i!==n;el.setAttribute('aria-hidden',i!==n?'true':'false');
 });
 q('#current').textContent='0'+(n+1);
}
function render(now){
 frame=0;
 p=motion.matches?0:lerp(p,target,.155);
 if(Math.abs(target-p)<.00012)p=target;
 for(let key of ['x','y'])pointer[key]=lerp(pointer[key],aim[key],.055);
 scene.update(p,now*.001,pointer,motion.matches);
 chapter(p<.165?0:p<.475?1:p<.765?2:3);
 q('.track span').style.width=(25+75*p)+'%';
 container.style.setProperty('--wash',String(Math.min(1,range(p,[.447,.54]),1-range(p,[.706,.81]))));
 const moving=Math.abs(pointer.x-aim.x)+Math.abs(pointer.y-aim.y)>.002;
 if(!motion.matches&&(p!==target||moving||(p>.75&&scrollY<hero.offsetHeight&&!document.hidden)))tick();
}
function tick(){if(!frame)frame=requestAnimationFrame(render)}
function readScroll(){target=motion.matches?0:clamp(scrollY/span);tick()}
function layout(){scene.resize(stage.clientWidth,stage.clientHeight);span=Math.max(1,hero.offsetHeight-stage.clientHeight);readScroll()}
function move(dir){
 const n=(current+dir+4)%4;
 window.scrollTo({top:span*stops[n],behavior:motion.matches?'instant':'smooth'});
}
q('#next').onclick=()=>move(1);
q('#prev').onclick=()=>move(-1);
q('.discover').onclick=()=>current===3||motion.matches?q('#servicios').scrollIntoView():move(1);
stage.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||motion.matches)return;aim.x=(e.clientX/innerWidth-.5)*1.1;aim.y=(e.clientY/innerHeight-.5)*1.1;tick()});
stage.addEventListener('pointerleave',()=>{aim.x=aim.y=0;tick()});
addEventListener('resize',layout);addEventListener('scroll',readScroll,{passive:true});
motion.addEventListener('change',layout);document.addEventListener('visibilitychange',tick);
layout();p=target;
})();
