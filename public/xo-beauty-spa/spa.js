const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
// Stable keys keep the booking links, media and prices in sync when the list is reordered.
const groups = [
 {id:'pestanas',label:'Pestañas',items:[
   {key:'naturales',name:'Pestañas naturales',detail:'Pelo a pelo',duration:'1 h 30 min',price:'₡15.000',photos:[1,5]},
   {key:'volumen',name:'Pestañas voluminosas',duration:'1 h 30 min',price:'₡20.000',photos:[5,1]},
   {key:'fibras',name:'Fibras tecnológicas',duration:'1 h 30 min',price:'₡20.000',photos:[5,2]}
 ]},
 {id:'faciales',label:'Rostro y labios',items:[
   {key:'limpieza',name:'Limpieza facial profunda',price:'₡15.000',photos:['limpieza-profunda','mascarilla-facial']},
   {key:'rejuvenecedor',name:'Facial rejuvenecedor',price:'₡20.000',photos:['mascarilla-facial','serum-facial']},
   {key:'nano',name:'Nano Botox',detail:'Rostro completo · Retoque a los 15 días',price:'₡85.000',photos:['nano-botox','antes-despues']},
   {key:'microlips',name:'Microlips',detail:'1,1 ml de ácido hialurónico',price:'₡90.000',photos:['microlips','labios-detalle']}
 ]},
 {id:'corporales',label:'Cuerpo y bienestar',items:[
   {key:'relajante',name:'Masaje relajante',price:'₡15.000',photos:['masaje-relajante','masaje']},
   {key:'alta',name:'Alta frecuencia en glúteos',detail:'Reserva con depósito previo',price:'₡10.000',photos:['alta-frecuencia','exfoliacion-corporal']}
 ]}
];
const services=[
 {key:'drenante',name:'Masaje drenante y moldeador',photos:[7,'antes'],description:'Consultá por el masaje de abdomen y cintura y cómo prepararte para tu cita.'},
 {key:'gluteos',name:'Masaje de glúteos',photos:['masaje-corporal',7],description:'Preguntá por el masaje de levantamiento de glúteos, su duración y el precio por sesión.'},
 {key:'lifting',name:'Lifting de pestañas y laminado de cejas',photos:[2,1],description:'El lifting realza la curva de tus pestañas y el laminado ayuda a peinar las cejas. Consultá por ambos servicios con Karolina.'},
 {key:'cejas',name:'Cejas y depilación',photos:[2,1],description:'Preguntá por el diseño de cejas y la depilación con cera. Indicá qué zona te interesa para conocer las opciones y el precio.'},
 {key:'madera',name:'Maderoterapia',photos:['maderoterapia','exfoliacion-corporal'],description:'Masaje corporal con instrumentos de madera. Consultá el precio y la duración de la sesión con Karolina.'},
 {key:'labios',name:'Valoración de labios',photos:[11,'microlips'],description:'¿Buscás definición o un toque de volumen? Consultá por la valoración, la técnica y los cuidados antes de agendar.'}
];
const profile='https://www.instagram.com/xo_beautyspa/';
const gallery=[
 [5,'p/DY0XwJvta-V','Extensiones con fibras','Pestañas','fibras'],
 ['masaje-relajante',null,'Masaje relajante','Cuerpo','relajante','Masaje manual de abdomen en camilla'],
 ['microlips',null,'Microlips','Labios','microlips'],
 ['limpieza-profunda',null,'Limpieza facial profunda','Faciales','limpieza','Espátula de limpieza facial sobre la mejilla'],
 [11,'reel/DVBsd-MDYRx','Contorno labial','Labios','labios'],
 [2,'p/DecC63JoRiC','Lifting de pestañas y laminado de cejas','Pestañas','lifting'],
 [7,'reel/DYiKytlJSA1','Masaje drenante','Cuerpo','drenante'],
 ['antes-despues',null,'Antes y después','Faciales',''],
 ['mascarilla-facial',null,'Facial mensual','Faciales','mensual','Aplicación de mascarilla facial con brochas'],
 [1,'p/C-DQa9SRXpw','Diseño de pestañas','Pestañas','volumen'],
 ['serum-facial',null,'Cuidados faciales','Faciales','cuidados','Gota de sérum sobre la mejilla'],
 ['exfoliacion-corporal',null,'Cuidado corporal','Cuerpo','corporal','Exfoliación manual de la espalda'],
 ['maderoterapia',null,'Maderoterapia','Cuerpo','madera','Copa, tabla y rodillo de madera para masaje'],
 ['labios-detalle',null,'Detalle de labios','Labios','microlips','Detalle de labios con brillo, fotografiado por X’O Beauty Spa']
].map(([id,path,name,group,service,alt=name])=>({id,path,name,group,service,alt}));
const guides=[
 ['masaje','Masaje relajante','relajante'],
 ['nano-botox','Nano Botox','nano'],
 ['alta-frecuencia','Alta frecuencia en glúteos','alta'],
 ['retencion','Retención de líquidos','drenante'],
 ['antes','Antes del masaje drenante','drenante'],
 ['despues','Después del masaje drenante','drenante']
].map(([id,name,service])=>({id,name,service}));
const massageStill = {
 id:'masaje-corporal', name:'Masaje de glúteos', service:'gluteos', filename:'masaje-corporal.jpg'
};
const allPhotos = new Map([...gallery, ...guides, massageStill].map(item => [item.id, item]));
const findPhoto = id => allPhotos.get(id);
function file(id) {
 const filename = findPhoto(id).filename || (id + (typeof id === 'number' ? '.jpg' : '.webp'));
 return 'estudio/' + filename;
}
function openPrint(item) {
 const collection = item.group ? gallery : guides;
 openGallery(item.id, collection.includes(item) ? collection : [item]);
}
const options=$('#options'),photo=$('#treatment-photo'),book=$('#booking'),treatment=$('#treatment');
const consultation='<svg><use href="#wa"/></svg> Consultar por WhatsApp';
const note=s=>[s.detail,s.duration].filter(Boolean).join(' · ');
const nameFor=s=>s.key==='microlips'?'Microlips ('+s.detail+')':
 s.key==='nano'?s.name:s.name.toLocaleLowerCase('es-CR')+(s.key==='naturales'?' pelo a pelo':'');
const galleryServices = [
 {key:'mensual',name:'Facial mensual'},
 {key:'cuidados',name:'Cuidados faciales'},
 {key:'corporal',name:'Cuidado corporal'}
];
const choices=[...services,...galleryServices,...groups.flatMap(g=>g.items)];
const byKey=key=>choices.find(s=>s.key===key);
const money=n=>'₡'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function advanceFor(key){
 if(['microlips','nano'].includes(key))return 10000;
 if(['limpieza','rejuvenecedor','naturales','volumen','fibras','lifting','relajante','gluteos','drenante','mensual','cuidados'].includes(key))return 5000;
 return null;
}
for(const group of groups){
 const heading=document.createElement('h3');
 heading.className='eyebrow rate-group';heading.id=group.id;heading.textContent=group.label;
 $('#prices').append(heading);
 const bookOptions=document.createElement('optgroup');
 bookOptions.label=group.label;treatment.append(bookOptions);
 for(const s of group.items){
  const button=document.createElement('button');
  button.className='price-row';button.type='button';
  button.setAttribute('aria-label',['Agendar '+s.name,note(s),s.price].filter(Boolean).join(', '));
  const sub=note(s)?'<span class="rate-info">'+note(s)+'</span>':'';
  button.innerHTML='<span class="rate-copy"><span class="rate-name">'+s.name+'</span>'+sub+'</span><span class="amount">'+s.price+'</span><span class="date-icon"><svg aria-hidden="true"><use href="#calendar"/></svg></span>';
  $('#prices').append(button);
  if(s.key==='microlips'){
   const more=document.createElement('a');
   more.className='procedure-link';more.href='#microlips';
   more.innerHTML='<svg aria-hidden="true"><use href="#play"/></svg> Ver el procedimiento de Microlips';
   button.classList.add('has-procedure');$('#prices').append(more);
  }
  bookOptions.append(new Option(s.name,s.name));
  button.onclick=()=>appointment(s.key);
  const preview=()=>{if(matchMedia('(min-width: 861px)').matches) showPrints(...s.photos)};
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview()});
  button.addEventListener('focus',preview);
 }
}
const moreOptions=document.createElement('optgroup');
moreOptions.label='Otros servicios';
treatment.append(moreOptions);
services.forEach((s,i)=>{
 const entry=document.createElement('div');
 entry.className='treatment';
 entry.innerHTML='<h3><button type="button" aria-controls="panel'+i+'" id="service'+i+'" aria-expanded="'+(i===0)+'">'+s.name+'<span class="plus"></span></button></h3><div class="panel" id="panel'+i+'" role="region" aria-labelledby="service'+i+'"><div><p>'+s.description+'</p><button class="textlink" data-book="'+s.key+'">'+consultation+'</button></div></div>';
 options.append(entry);moreOptions.append(new Option(s.name,s.name));
 entry.querySelector('h3 button').onclick=()=>choose(i,true);
});
galleryServices.forEach(service=>moreOptions.append(new Option(service.name,service.name)));
let chosen=-1,displayed="";
function choose(i,allowToggle=false){
 const s=services[i];const closed=i<0||(allowToggle&&chosen===i);chosen=closed?-1:i;
 $$('.treatment').forEach((el,n)=>{el.querySelector('h3 button').setAttribute('aria-expanded',n===chosen);el.querySelector('.panel').inert=n!==chosen;});
 if(closed)return;
 showPrints(...s.photos);
}
function showPrints(id,detail){
 const pair=id+'-'+detail;
 if(displayed===pair)return;
 displayed=pair;
 const main=findPhoto(id),extra=findPhoto(detail),second=$('#treatment-detail');
 photo.src=file(main.id);photo.alt=main.alt||main.name;
 second.src=file(extra.id);second.alt=extra.alt||extra.name;
 $('.primary-print').classList.toggle('is-guide',guides.includes(main));
 $('.primary-print').onclick=()=>openPrint(main);
 $('.detail-print').onclick=()=>openPrint(extra);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.lookbook').animate([{opacity:.72,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
 setSource($('#post'),main);
}
function setSource(anchor,item){
 anchor.href=item.path?profile+item.path+'/':file(item.id);
 const label=item.path?(anchor.id==='post'?'Ver publicación de @xo_beautyspa':'Ver en Instagram'):'Abrir imagen completa';
 anchor.innerHTML='<svg aria-hidden="true"><use href="#'+(item.path?'ig':'expand')+'"/></svg> '+label;
}
choose(-1);
showPrints(5,'microlips');

const dateFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Costa_Rica'});
// Booking calendar. Past days and Sundays (the spa is closed) are disabled, so they can't be picked.
// Dates are 'YYYY-MM-DD' strings; as Dates they are UTC midnights, so getUTCDay is the weekday anywhere.
// "Today" is Costa Rica's. Arrow keys move between open days (one tab stop for the whole month).
let picked='',view;
const grid=$('#cal-grid'),iso=d=>d.toISOString().slice(0,10),utc=s=>new Date(s+'T00:00Z');
const monthTitle=new Intl.DateTimeFormat('es-CR',{month:'long',year:'numeric',timeZone:'UTC'});
const dayTitle=new Intl.DateTimeFormat('es-CR',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
const today=()=>dateFormat.format(new Date());
const bookable=s=>s>=today()&&utc(s).getUTCDay()!==0;
function drawCalendar(focus){
 const y=view.getUTCFullYear(),m=view.getUTCMonth();
 const days=Array.from({length:new Date(Date.UTC(y,m+1,0)).getUTCDate()},(_,i)=>iso(new Date(Date.UTC(y,m,i+1))));
 const stop=[focus,picked].find(s=>days.includes(s))||days.find(bookable);
 $('#cal-month').textContent=monthTitle.format(view);
 $('#cal-prev').disabled=days[0].slice(0,7)<=today().slice(0,7);
 grid.replaceChildren(...Array.from({length:(view.getUTCDay()+6)%7},()=>document.createElement('span')),...days.map(s=>{
  const b=document.createElement('button');
  b.type='button';b.dataset.date=s;b.textContent=+s.slice(8);b.disabled=!bookable(s);b.tabIndex=s===stop?0:-1;
  b.setAttribute('aria-label',dayTitle.format(utc(s)));b.setAttribute('aria-pressed',s===picked);
  return b;
 }));
 if(focus)grid.querySelector('[data-date="'+focus+'"]').focus();
}
function showMonth(s,focus){view=utc(s.slice(0,8)+'01');drawCalendar(focus)}
grid.addEventListener('click',e=>{
 const s=e.target.closest('button:not(:disabled)')?.dataset.date;
 if(!s)return;
 picked=picked===s?'':s;drawCalendar(s);updateURL();
 // With a day picked, scroll the dialog to its end so "Continuar en WhatsApp" (below the calendar) shows.
 // The dialog itself, not scrollIntoView: that also scrolls ancestors, and iOS can move the page behind.
 if(picked)book.scrollTo({top:book.scrollHeight,behavior:reduce.matches?'auto':'smooth'});
});
grid.addEventListener('keydown',e=>{
 const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],from=e.target.dataset.date;
 if(!step||!from)return;
 e.preventDefault();
 for(let t=utc(from).getTime(),n=0;n<60;n++){
  const s=iso(new Date(t+=step*864e5));
  if(s<today())return;
  if(bookable(s))return showMonth(s,s);
 }
});
$('#cal-prev').onclick=()=>{view.setUTCMonth(view.getUTCMonth()-1);drawCalendar();if($('#cal-prev').disabled)$('#cal-next').focus()};
$('#cal-next').onclick=()=>{view.setUTCMonth(view.getUTCMonth()+1);drawCalendar()};
function updateURL(){
 const service=choices.find(s=>s.name===treatment.value);
 const summary=$('#selection');
 summary.hidden=!service?.price;
 summary.replaceChildren();
 const deposit=advanceFor(service?.key);
 const policy=$('.deposit-note');
 policy.replaceChildren();
 if(deposit){
  const total=service?.price?Number(service.price.replace(/[^0-9]/g,'')):0;
  policy.innerHTML='<div><span>Anticipo de reserva</span><strong>'+money(deposit)+'</strong></div>'+
    (total?'<div><span>Saldo el día de la cita</span><strong>'+money(total-deposit)+'</strong></div>':'')+
    '<small>El anticipo confirma tu cita y se descuenta del total. No es reembolsable.</small>';
 }else{
  policy.textContent='Para reservar se requiere un anticipo no reembolsable. Consultá el monto por WhatsApp. Se descuenta del total.';
 }
 let text='¡Hola, X’O Beauty Spa! ';
 if(service?.price){
  const detail=document.createElement('span'), amount=document.createElement('strong');
  detail.textContent=note(service)||'Precio del servicio';amount.textContent=service.price;
  summary.append(detail,amount);
  text+='Quisiera agendar '+nameFor(service)+' por '+service.price+'.';
 }else text+=service?'Me interesa el servicio de '+nameFor(service)+'.':'¿Me ayudan a elegir un servicio?';
 if(picked){
  const [y,m,d]=picked.split('-');text+=' ¿Tienen espacio el '+d+'/'+m+'/'+y+'?';
 }else if(service)text+=' ¿Qué horarios tienen disponibles?';
 if(deposit)text+=' ¿Me pasan los datos para el anticipo de '+money(deposit)+'?';
 $('#continue').href='https://wa.me/50664030366?text='+encodeURIComponent(text);
}
function appointment(i){
 treatment.value=i===''?'':byKey(i).name;
 picked='';showMonth(today());  // every opening starts with no day chosen
 updateURL();book.showModal();book.scrollTop=0;document.body.classList.add('modal-open');
}
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>appointment(b.dataset.book)));
treatment.addEventListener('change',updateURL);
$('#appointment').onsubmit=e=>{e.preventDefault();$('#continue').click()};
book.addEventListener('close',()=>document.body.classList.remove('modal-open'));
$('.close').onclick=()=>book.close();book.onclick=e=>{if(e.target===book)book.close()};
const viewer=$('#viewer'),wall=$('#portfolio'),filters=$$('.filters button'),large=$('#full-photo');
let pool=gallery,index=0;
function show(i){
 index=(i+pool.length)%pool.length;
 const item=pool[index];
 large.src=file(item.id);large.alt=item.alt||item.name;
 $('#image-title').textContent=item.name;
 const service=byKey(item.service);
 const rate=$('#viewer-rate');
 rate.hidden=!service?.price;
 rate.textContent=service?.price||'';
 $('#inquire span').textContent=service?.price?'Agendar':'Consultar';
 $('.viewer-index').textContent=(index+1).toString().padStart(2,'0')+' / '+pool.length.toString().padStart(2,'0');
 setSource($('#original'),item);
 $('#inquire').onclick=()=>{viewer.close();appointment(item.service)};
}
function openGallery(id,list){
 pool=list;show(pool.findIndex(o=>o.id===id));
 viewer.showModal();document.body.classList.add('modal-open');
}
function tileFor(item,list){
 const tile=document.createElement('button');
 tile.type='button';tile.className='tile';tile.dataset.art=item.id;
 tile.setAttribute('aria-label','Ampliar imagen de '+item.name);
 const kind=item.group?'':' leaflet';
 tile.innerHTML='<span class="picture'+kind+'"><img src="'+file(item.id)+'" alt="'+(item.alt||item.name)+'" loading="lazy"><span class="enlarge"><svg><use href="#expand"/></svg></span></span><span class="work-name">'+item.name+'</span>';
 tile.onclick=()=>openGallery(item.id,list);
 return tile;
}
function paint(group){
 const list=group==='Todo'?gallery:gallery.filter(o=>o.group===group);
 $('#photo-count').textContent=list.length+' fotos';
 wall.replaceChildren(...list.map(item=>tileFor(item,list)));
 wall.dataset.size=String(list.length);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  [...wall.children].forEach((tile,n)=>tile.animate(
   [{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],
   {duration:260,delay:Math.min(n,3)*32,easing:'ease-out',fill:'backwards'}));
 }
}
const shelf=$('#guide-list'),left=$('#prev-guide'),right=$('#next-guide');
shelf.append(...guides.map(item=>tileFor(item,guides)));
function bounds(){
 left.disabled=shelf.scrollLeft<3;
 right.disabled=shelf.scrollLeft+shelf.clientWidth>=shelf.scrollWidth-3;
}
function advance(dir){
 const step=shelf.children[1].offsetLeft-shelf.children[0].offsetLeft;
 shelf.scrollBy({left:dir*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
left.onclick=()=>advance(-1);right.onclick=()=>advance(1);
shelf.addEventListener('scroll',bounds,{passive:true});
addEventListener('resize',bounds);bounds();
filters.forEach(btn=>btn.onclick=()=>{
 filters.forEach(other=>other.setAttribute('aria-pressed',String(other===btn)));
 paint(btn.textContent.trim());
});
paint('Todo');
$('#previous-photo').onclick=()=>show(index-1);$('#next-photo').onclick=()=>show(index+1);
$('.dismiss').onclick=()=>viewer.close();
viewer.addEventListener('close',()=>{if(!book.open)document.body.classList.remove('modal-open')});
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')show(index-1);
 if(e.key==='ArrowRight')show(index+1);
});
let tx,ty;
large.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
large.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
 if(!e.touches.length&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)) show(index+(dx<0?1:-1));
},{passive:true});
const header=$('#topbar'),menu=$('#menu');
function toggle(open){
 header.classList.toggle('expanded',open);
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
}
menu.onclick=()=>toggle(!header.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=$$('#nav a'), sections=links.map(a=>$(a.hash));
function nav(){
 header.classList.toggle('solid',window.scrollY>sections[0].offsetHeight-innerHeight+30);
 let i=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.35);
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)i=links.length-1;
 links.forEach((a,n)=>a.classList.toggle('current',n===i));
}
window.addEventListener('scroll',nav,{passive:true});nav();

// A single player keeps playback, motion preferences and manual pauses in sync.
const film=$('#film'),roll=$('#roll'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clips={
 microlips:{key:'microlips',button:'Agendar Microlips',label:'Microlips',poster:'microlips.webp'},
 limpieza:{key:'limpieza',button:'Agendar limpieza',label:'limpieza facial profunda',poster:'limpieza.jpg'},
 'masaje-corporal':{key:'gluteos',button:'Consultar masaje',label:'masaje de glúteos',poster:'masaje-corporal.jpg'}
};
let currentClip='',inView=false;
const playChoice=new Map();
function rollState(){
 const stopped=film.paused;
 roll.setAttribute('aria-label',(stopped?'Reproducir':'Pausar')+' video de '+clips[currentClip].label);
 roll.querySelector('use').setAttribute('href',stopped?'#play':'#pause');
 roll.querySelector('span').textContent=stopped?'Ver video':'Pausar';
 roll.classList.toggle('playing',!stopped);
}
function syncFilm(){
 const auto=!reduce.matches&&currentClip==='limpieza';
 if(!inView||document.hidden||viewer.open||book.open||!(playChoice.get(currentClip)??auto))film.pause();
 else if(film.paused)film.play().catch(rollState);
}
function selectClip(id){
 if(!Object.hasOwn(clips,id)||id===currentClip)return;
 const clip=clips[id],service=byKey(clip.key);
 currentClip=id;
 film.pause();
 $('.film').dataset.film=id;
 $$('.reels a').forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+id)));
 $$('[data-story]').forEach(el=>el.hidden=el.dataset.story!==id);
 film.poster='estudio/'+clip.poster;
 film.setAttribute('aria-label','Video de '+clip.label+' en X’O Beauty Spa');
 film.src='estudio/'+id+'.mp4';film.load();
 roll.hidden=false;
 $('#film-price').textContent=service.price||'';
 $('#film-book span').textContent=clip.button;
 $('#film-book').onclick=()=>appointment(clip.key);
 $('.deposit-link').textContent='Anticipo de '+money(advanceFor(clip.key))+' para reservar';
 rollState();syncFilm();
}
const fromHash=()=>selectClip(location.hash.slice(1));
window.addEventListener('hashchange',fromHash);
selectClip(Object.hasOwn(clips,location.hash.slice(1))?location.hash.slice(1):'microlips');
roll.onclick=()=>{
 const start=film.paused;
 playChoice.set(currentClip,start);
 if(start)film.play().catch(rollState);else film.pause();
};
film.onplay=film.onpause=rollState;
film.addEventListener('error',()=>{roll.hidden=true});
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting&&entry.intersectionRatio>=.2;syncFilm()},{threshold:[0,.2]}).observe(film);
document.addEventListener('visibilitychange',syncFilm);
reduce.addEventListener('change',()=>{if(reduce.matches){playChoice.clear();syncFilm()}});
const dialogWatcher=new MutationObserver(syncFilm);
[viewer,book].forEach(el=>dialogWatcher.observe(el,{attributes:true,attributeFilter:['open']}));
function openPolicy(){
 if(location.hash==='#retoques')$('#retoques').open=true;
}
window.addEventListener('hashchange',openPolicy);openPolicy();
