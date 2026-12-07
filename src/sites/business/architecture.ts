// Original perspective sketches of two builds. Geometry stays in world units.
// Canvas uses the same scene for cards, motion, print and reduced motion.
type Point = [number, number];
type Ink = string | CanvasGradient;
const cap = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => { const u = cap(v); return u * u * (3 - 2 * u); };
const noise = (i: number) => {
  const n = Math.sin(i * 412.7 + 3.71) * 43892.41;
  return n - Math.floor(n);
};

export function drawBuild(c: CanvasRenderingContext2D, w: number, h: number, progress: number, home: boolean) {
  const mobile = w < h * .97;
  const t = cap(progress);
  const evening = ease((t - .7) / .3);
  const tilt = ease(t);
  const angle = home ? .49 - .26 * tilt : .66 - .45 * tilt;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const cx = w * (mobile ? .51 : home ? .685 : .69) - tilt * w * (mobile ? 0 : .016);
  const foot = h * (mobile ? (home ? .47 : .565) : (.81 - .03 * tilt));
  const scale = home ? Math.min(w * (mobile ? .025 : .0134), h * .039)
    : Math.min(h * (mobile ? .0057 : .0081), w * (mobile ? .019 : .012)) * (1 + .035 * tilt);
  const eye = home ? 8.8 - 4.5 * tilt : 17 - 8 * tilt;
  const far = home ? 71 : 142;
  const horizon = foot - eye * scale;
  const pt = (x: number, y: number, z: number): Point => {
    const k = far / (far - x * sin - z * cos);
    return [cx + (x * cos - z * sin) * scale * k, horizon + (eye - y) * scale * k];
  };
  const grad = (y1: number, y2: number, ...colors: string[]) => {
    const g = c.createLinearGradient(0, y1, 0, y2);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  };
  const poly = (points: Point[], color: Ink, line = false, size = 1) => {
    c.beginPath();
    for (const [x,y] of points) c.lineTo(x,y);
    c.closePath();
    if (line) { c.lineWidth = size; c.strokeStyle = color; c.stroke(); }
    else { c.fillStyle = color; c.fill(); }
  };
  const path = (a: Point,b: Point,color: Ink,size=1) => {
    c.strokeStyle=color; c.lineWidth=size; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke();
  };
  const plane = (x:number,z:number,a:number,b:number,y:number,color:Ink,wire=false) =>
    poly([pt(x,y,z),pt(a,y,z),pt(a,y,b),pt(x,y,b)], color, wire, .8);
  const front = (x:number,z:number,a:number,y:number,v:number,color:Ink) =>
    poly([pt(x,y,z),pt(a,y,z),pt(a,v,z),pt(x,v,z)],color);
  const side = (x:number,z:number,b:number,y:number,v:number,color:Ink) =>
    poly([pt(x,y,z),pt(x,y,b),pt(x,v,b),pt(x,v,z)],color);
  const block = (x:number,z:number,a:number,b:number,y:number,v:number,f:Ink,s:Ink,r:Ink) => {
    front(x,b,a,y,v,f); side(a,z,b,y,v,s);
    if (eye > v) plane(x,z,a,b,v,r);
    else if (eye < y) plane(x,z,a,b,y,"#785942");
  };
  c.save();
  c.lineJoin="round";
  c.globalAlpha=1;
  c.fillStyle=grad(0,horizon,"#31758b","#84b4c0","#f3d2a2","#f8cc8f");
  c.fillRect(0,0,w,h);
  c.globalAlpha=.91*evening;
  c.fillStyle=grad(0,horizon,"#0e233e","#304b70","#976b67","#ff9d59");
  c.fillRect(0,0,w,h);
  c.globalAlpha=1;
  const sx=w*(mobile?.84:.89)-t*w*.04, sy=horizon-h*(.17-.16*evening);
  const sun=c.createRadialGradient(sx,sy,0,sx,sy,h*.52);
  sun.addColorStop(0,"#fff8cf");sun.addColorStop(.095,"#ffdc9fab");sun.addColorStop(1,"#ffb45800");
  c.fillStyle=sun;c.fillRect(0,0,w,h);
  c.fillStyle="#fff5d3";c.beginPath();c.arc(sx,sy,h*.028,0,Math.PI*2);c.fill();
  // Long streaks of high cloud, in layers of differing parallax.
  for(let i=1;i<76;i++) {
    const x=noise(i)*w-w*.08+t*(i%4)*w*.013, y=(.15+noise(i+30)*.81)*horizon;
    c.fillStyle="rgba(255,243,218,"+(.016+noise(200+i)*.056)+")";
    c.beginPath();c.ellipse(x,y,noise(i+40)*w*.16,1+h*noise(60+i)*.006,-.046,0,7);c.fill();
  }
  for(let layer=0;layer<2;layer++) {
    c.fillStyle=layer ? "#3b596385" : "#61717a4a";
    for(let i=0;i<98;i++) {
      const x=(i/89-.04)*w-(1+layer)*t*w*.016;
      const n=noise(i+layer*127);
      const bh=(.008+.115*Math.pow(n,5)) * h * (layer?.66:1), bw=(.006+.017*noise(i*11))*w;
      c.fillRect(x,horizon-bh,bw,bh+2);
      if(n>.88)c.fillRect(x+.4*bw,horizon-bh*1.16,1,bh*.19);
    }
  }
  c.fillStyle=grad(horizon,h,"#749399","#3e7177","#0b3c49");c.fillRect(0,horizon,w,h-horizon);
  for(let i=0;i<410;i++) {
    const u=noise(i+300), x=w*noise(i*2), y=horizon+(h-horizon)*u*u;
    c.fillStyle=Math.abs(x-sx)<(.02+.12*u)*w*noise(510+i) ? "#ffeab492":"#dbf3f124";
    c.fillRect(x,y,(1+u*28)*noise(i+71),.5+u*.78);
  }
  // Ambient distance falls away behind the illuminated buildings.
  c.fillStyle="rgba(7,24,46,"+evening*.33+")";c.fillRect(0,0,w,h);
  const tree=(x:number,z:number,base:number,ht:number,i:number)=>{
    const [xx,yy]=pt(x,base+ht*.7,z), rad=scale*ht*.34;
    path(pt(x,base,z),[xx,yy],"#5c4b33",Math.max(1,rad*.11));
    for(let j=0;j<22;j++){
      const a=noise(j+i)*6.28, r=noise(30+j)*rad*.86;
      c.fillStyle=["#213e35","#385341","#657345","#a69b5a"][Math.min(3,Math.floor((j/22)*3+noise(i+j)*.8))];
      c.beginPath();c.arc(xx+Math.cos(a)*r,yy+Math.sin(a)*r-j*rad*.024,rad*(.17+noise(j)*.35),0,7);c.fill();
    }
  };
  const terrace=(x:number,z:number,a:number,b:number,y:number,d:number)=>{
    block(x,z,a,b,y,y+d,"#eddec4","#b89974","#fbefd5");
    front(x,b,a,y,y+.085,"#99816a");
    path(pt(x,y+d,b),pt(a,y+d,b),"#ffedd2",.85);
  };
  // Continuous planes of glazing with individual mullions, blinds and lit rooms.
  const glass=(x:number,z:number,a:number,b:number,y:number,v:number,id:number)=>{
    const n=home?9:11, step=(a-x)/n, deep=(b-z)/7;
    const windowInk = grad(pt(x,v,b)[1],pt(x,y,b)[1],"#18323c","#41606a","#8aa2a3");
    front(x,b,a,y,v,windowInk); side(a,z,b,y,v,"#213742");
    for(let j=0;j<n;j++){
      const u=x+j*step, seed=noise(id*27+j);
      if(seed<evening*.58) front(u,b,u+step,y,v,seed<.26?"#f2be78":"#ffe2a9");
      else if(seed>.72) front(u,b,u+step,y,v,"#bdd0c734");
      front(u,b,u+.085,y,v,"#142e36");
      path(pt(u+.095,y,b),pt(u+.095,v,b),"#b7c1b590",.65);
    }
    for(let j=0;j<7;j++){
      const u=z+j*deep, seed=noise(id*73+20+j);
      if(seed<evening*.49) side(a,u,u+deep,y,v,"#bb793d");
      side(a,u,u+.14,y,v,"#132633");
      if(seed>.7) side(a,u,u+deep,y,v,"#eff5f21a");
    }
  };
  if(!home) {
    const floors=26, pitch=2.96, level=4+22*ease(t*1.19), done=Math.ceil(level);
    const span=(i:number)=>10.7-.44*Math.floor(i/5)-Math.max(0,i-20)*.4;
    // Shoreline, podium and waterfront stairs.
    block(-25,-22,24,16,-1.2,0,"#605348","#372e2b","#cab799");
    for(let i=0;i<6;i++)terrace(-21+i*.5,12,17-i*.35,21-i*.8,-1.3+i*.22,.19);
    for(let i=0;i<9;i++)tree(-20+i*4.8,-12,0,4.5+noise(i)*3,i+12);
    const base=pt(0,0,0)[1];
    c.save();c.translate(0,base*2);c.scale(1,-1);c.globalAlpha=.16;
    for(let i=0;i<Math.min(done,11);i++)front(-10,7,10,i*pitch,i*pitch+2.6,"#0c3343");c.restore();
    // A full-height blueprint is visible before the solid facade rises.
    for(let i=floors;i>=done;i--){
      const k=span(i), y=i*pitch;
      plane(-k,-7,k,7,y,"#f9f0d9af",true);
      for(const x of [-k,0,k])path(pt(x,y,7),pt(x,y-pitch,7),"#fff1cd9a",.85);
      path(pt(k,y,-7),pt(k,y-pitch,-7),"#fdf2d69c",.85);
    }
    const floor=(i:number)=>{
      const k=span(i), y=i*pitch, q=cap(level-i), v=y+q*pitch;
      const a=k+.95+Math.sin(i*.36)*1.23, x=-k-1.2+Math.sin(i*.36)*1.18;
      terrace(x,-8,a,8.4,y,.35*q);
      glass(-k+.6,-6.8,k-.6,6.8,y+.34*q,v,i);
      for(const u of [-k+.5,-k+1.08,k-1.22,k-.6]){
        block(u,6.8,u+.32,7.32,y+.33*q,v,"#e5cfae","#99754e","#e0cdb3");
      }
      front(x,8.4,a,y+.36*q,y+1.23*q,"#82b6c153");
      side(a,-8,8.4,y+.36*q,y+1.23*q,"#3d6a7650");
      path(pt(x,y+1.23*q,8.4),pt(a,y+1.23*q,8.4),"#fae3c4d4",.8);
      path(pt(a,y+1.23*q,8.4),pt(a,y+1.23*q,-8),"#c3dbdcbb",.65);
      if(i%5===4&&q>.96)for(let j=0;j<4;j++)tree(x+1+j*.7,7.7,y+.35,1.38,j+i);
      if(i===done-1)terrace(x-.2,-8.2,a+.2,8.65,v,.39);
    };
    const split=Math.min(done,Math.floor(eye/pitch));
    for(let i=0;i<split;i++)floor(i);
    for(let i=done-1;i>=split;i--)floor(i);
    if(t>.825)for(let i=0;i<5;i++)tree(i*2-4,1,77.4,ease((t-.825)/.1)*(2+noise(i)*2),19+i);
    for(let i=0;i<8;i++)tree(i<4?-20+i*2.4:13+(i-4)*2.6,11,.15,3.9+noise(2+i)*4,i);
  } else {
    // The villa starts at grade. Its footprint, structure, joinery and pool follow.
    block(-19,-14,19,16,-1,0,"#796c59","#45362d","#ad9b78");
    for(let i=0;i<11;i++)tree(-17+i*3.3,-10,0,4+noise(77+i)*6,13+i);
    const slab=ease((t-.05)*6), frame=ease((t-.17)*4.3), upper=ease((t-.34)*4.5);
    const walls=ease((t-.49)*4), detail=ease((t-.66)*5);
    for(let j=0;j<=7;j++)path(pt(-14+j*4,.03,-10),pt(-14+j*4,.03,6),"#fff0bdaf",1);
    for(let j=0;j<=4;j++)path(pt(-14,.03,-10+j*4),pt(14,.03,-10+j*4),"#fff0bdaf",1);
    if(slab>0)terrace(-14,-9,14,6,0,slab*.56);
    const posts=(x:number,a:number,z:number,b:number,y:number,v:number)=>{
      for(const xx of [x,(a+x)/2,a])for(const zz of [z,b])
        block(xx-.21,zz-.21,xx+.21,zz+.21,y,v,"#e6d3ae","#8f7355","#f6e6c7");
    };
    if(frame>0){
      posts(-12,12,-7,4,.54,.54+frame*5);
      if(walls>0){
        glass(-11.9,-6.9,11.9,3.65,.55,.55+4.99*walls,41);
        block(-11.9,-7,-5.5,4,.55,.55+4.99*walls,"#ab714a","#7c4d2d","#dcb984");
        for(let j=0;j<28;j++)front(-11.9+j*.226,4,-11.82+j*.226,.55,.55+4.99*walls,"#593826");
      }
      terrace(-13.4,-8,14,5.1, .54+frame*5,.52*frame);
    }
    if(upper>0){
      posts(-9,11,-6,2,6.05,6.05+upper*4.3);
      if(walls>0) {
        glass(-8.9,-5.99,10.99,1.94,6.05,6.05+walls*4.3,67);
        block(5,-5,10.9,2.13,6.05,6.05+walls*4.3,"#dfc9a7","#ad9579","#efdac1");
        for(let j=0;j<13;j++)front(5.4+j*.395,2.15,5.65+j*.395,6.05,6.05+walls*4.3,"#80532e");
        front(-12,4.9,13,6.05,6.05+walls*1.2,"#9acbd864");
        path(pt(-12,6.05+walls*1.2,4.9),pt(13,6.05+walls*1.2,4.9),"#fff8e3");
      }
      terrace(-10.7,-7.3,12.2,3.65,6.05+upper*4.3,.55*upper);
    }
    if(detail>0){
      c.globalAlpha=detail;
      plane(-14,6,14,14.7,.12,"#ebd6b7");
      plane(-11,7.5,11.6,14,.16,"#25868b");
      for(let j=0;j<57;j++){
        const x=-11+noise(j)*20, z=7.6+noise(j+25)*6.28;
        path(pt(x,.17,z),pt(x+noise(j+1)*2,.17,z),"#b5efea88",.8);
      }
      for(let i=0;i<3;i++)tree(i<2?-15+i:15.6,6+i*2,.1,5+i,i+16);
      c.globalAlpha=1;
    }
  }
  c.restore();
}
