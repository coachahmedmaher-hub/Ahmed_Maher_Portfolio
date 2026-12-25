{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
/* motion runs on every device (owner's choice); devices that ask for less motion get an off switch in the footer */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let choice='';try{choice=localStorage.getItem('motion')||''}catch{} choice=choice||(/^motion-(on|off)$/.test(window.name)?window.name.slice(7):'');
const calm=reduce&&choice==='off';
const motion=!calm&&!!window.gsap&&!!window.ScrollTrigger;
let seed=11; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
if(motion){root.classList.add('motion');gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});}

/* ---------- torn edges between sections ---------- */
const jag=(w,h,lo,hi,step)=>{let d=`M0 ${h}`,x=0,y=(lo+hi)/2;while(x<w){y=Math.min(hi,Math.max(lo,y+(rnd()-.5)*(hi-lo)*.75));d+=`L${x.toFixed(1)} ${y.toFixed(1)}`;x+=step*(.4+rnd());}return d+`L${w} ${y.toFixed(1)}L${w} ${h}Z`;};
$$('.rip').forEach(r=>{const w=innerWidth>760?1440:480,c=r.dataset.c==='paper'?'#d9d8d6':'#0a0909';
  r.innerHTML=`<svg viewBox="0 0 ${w} 36" preserveAspectRatio="none"><path fill="#fff" d="${jag(w,36,2,18,9)}"/><path fill="${c}" d="${jag(w,36,15,30,9)}"/></svg>`;});

/* ---------- split each world into two torn halves ---------- */
if(motion) $$('.build,.guard').forEach(w=>{
  const sheet=$('.sheet',w), pts=[],lean=(rnd()-.5)*16;
  for(let y=0,x=0;y<=100;y+=1.6+rnd()*1.6){x=x*.72+(rnd()-.5)*3.2;pts.push([50+lean*(y/100-.5)+x+Math.sin(y/9)*1.3,y]);}
  pts.push([pts[pts.length-1][0],100.5]);
  const poly=(side,off)=>`polygon(${side<0?'0 0,':'100% 0,'}${pts.map(p=>`${(p[0]+side*-off*(.5+rnd())).toFixed(2)}% ${p[1].toFixed(2)}%`).join()},${side<0?'0 100.5%':'100% 100.5%'})`;
  [-1,1].forEach((s,i)=>{
    const piece=document.createElement('div');piece.className='piece '+(s<0?'l':'r');
    const fibre=document.createElement('div');fibre.className='fibre';fibre.style.clipPath=poly(s,1.5);
    const body=i?sheet.cloneNode(true):sheet;
    body.style.clipPath=`polygon(${s<0?'0 0,':'100% 0,'}${pts.map(p=>`calc(${p[0].toFixed(2)}% ${s<0?'+ 3px':'- 0px'}) ${p[1].toFixed(2)}%`).join()},${s<0?'0 100.5%':'100% 100.5%'})`;
    if(i){body.setAttribute('aria-hidden','true');$$('a',body).forEach(a=>a.tabIndex=-1);}
    piece.append(fibre,body);w.append(piece);
  });
});

/* ---------- ransom-note name ---------- */
const looks=[['#f6f5f3','#0a0909','Anton'],['#e2131d','#fff','Anton'],['#141212','#f6f5f3','Alex'],['#c9c7c4','#0a0909','Georgia,serif'],['#f6f5f3','#e2131d','Marker'],
  ['#141212','#fff','Anton'],['#f6f5f3','#0a0909','Alex'],['#e2131d','#0a0909','Marker'],['#c9c7c4','#0a0909','Anton'],['#f6f5f3','#0a0909','Georgia,serif']];
function name(ar){
  const words=ar?[['ماهر'],['أحمد']]:[[...'AHMED'],[...'MAHER']];let n=0;
  if(ar&&innerWidth<=760)words.reverse();
  ['.w1','.w2'].forEach((s,i)=>{const el=$(s);el.replaceChildren(...words[i].map(ch=>{
    const k=looks[ar?(i?1:0):n],e=document.createElement('span');n++;e.className='scrap';e.textContent=ch;
    const j=()=>(rnd()*7).toFixed(1);
    e.style.cssText=`--bg:${k[0]};color:${k[1]};font-family:${ar?'Alex':k[2]};font-weight:${/Alex|Geo/.test(k[2])||ar?900:400};rotate:${((rnd()-.5)*(ar?7:13)).toFixed(1)}deg;top:${((rnd()-.5)*.1).toFixed(3)}em;font-size:${ar?'.98em':/Marker|Alex|Geo/.test(k[2])?'.86em':'1em'};--cp:polygon(${j()}% ${j()}%,52% ${j()}%,${100-j()}% ${j()}%,${100-j()}% 55%,${100-j()}% ${100-j()}%,45% ${100-j()}%,${j()}% ${100-j()}%,${j()}% 48%)`;
    if(ar)e.style.padding='.02em .22em .2em';
    return e;}));});
}
function assemble(){
  if(!motion)return;
  gsap.killTweensOf('.scrap');
  gsap.from('.scrap',{x:()=>gsap.utils.random(-innerWidth*.5,innerWidth*.5),y:()=>gsap.utils.random(-innerHeight*.9,innerHeight*.5),rotation:()=>gsap.utils.random(-260,260),scale:2.1,opacity:0,duration:.95,ease:'expo.out',stagger:{each:.075,from:'random'},delay:.15,clearProps:'opacity',onComplete(){
    $$('.scrap').forEach((e,i)=>gsap.to(e,{rotation:(i%2?'+=':'-=')+4,y:i%3?-7:7,duration:1.5+i%4*.3,ease:'sine.inOut',yoyo:true,repeat:-1}));}});
}

/* ---------- language ---------- */
const tr=$$('[data-ar]');tr.forEach(e=>e.dataset.en=e.innerHTML);
function setLang(l,first){
  const ar=l==='ar';root.lang=l;root.dir=ar?'rtl':'ltr';
  tr.forEach(e=>e.innerHTML=ar?e.dataset.ar:e.dataset.en);
  $$('.i18n').forEach(e=>e.dir=ar?'rtl':'ltr');
  $('#lang').textContent=ar?'English':'عربي';$('#lang').lang=ar?'en':'ar';
  document.title=ar?'كابتن أحمد ماهر':'Ahmed Maher, coach';
  seed=11;name(ar);assemble();
  try{if(!first)localStorage.setItem('lang',l)}catch{}
  if(motion&&!first)ScrollTrigger.refresh();
}
let saved;try{saved=localStorage.getItem('lang')}catch{}
setLang(saved||(navigator.language||'').startsWith('ar')&&'ar'||'en',true);
$('#lang').onclick=()=>setLang(root.lang==='ar'?'en':'ar');

/* ---------- motion switch, only for devices that ask for less motion ---------- */
if(reduce){const b=$('#motion');b.hidden=false;const k=calm?['Turn motion on','شغّل الحركة']:['Turn motion off','وقّف الحركة'];
  b.dataset.en=k[0];b.dataset.ar=k[1];tr.push(b);b.textContent=k[root.lang==='ar'?1:0];
  b.onclick=()=>{const v=calm?'on':'off';window.name='motion-'+v;try{localStorage.setItem('motion',v)}catch{} scrollTo(0,0);location.reload();};}

/* ---------- certificate deck ---------- */
const deck=$('#deck');let cards=$$('img',deck),busy=false;
const pose=i=>({x:i*5,y:i*7,rotation:[-2,3,-4,2.5,-1.5,4,-3][i%7],zIndex:20-i});
const lay=()=>cards.forEach((c,i)=>{const p=pose(i);if(motion)gsap.to(c,{...p,duration:.45,ease:'back.out(1.6)'});else c.style.cssText=`z-index:${p.zIndex};transform:translate(${p.x}px,${p.y}px) rotate(${p.rotation}deg)`;});
lay();
function flick(){if(busy)return;const c=cards.shift();cards.push(c);
  if(!motion)return lay();busy=true;
  gsap.to(c,{x:()=>root.dir==='rtl'?-deck.offsetWidth*.9:deck.offsetWidth*.9,y:-70,rotation:root.dir==='rtl'?-32:32,duration:.32,ease:'power2.in',onComplete(){gsap.set(c,{zIndex:1});busy=false;lay();}});}
deck.onclick=$('#next').onclick=flick;

/* ---------- heat lamp ---------- */
const lamp=$('#lamp'),lit=$('.mosaic',lamp).cloneNode(true);lit.classList.add('lit');lit.setAttribute('aria-hidden','true');$$('img',lit).forEach(i=>i.alt='');lamp.append(lit);

if(motion){
  const pos={x:62,y:30},put=()=>{lamp.style.setProperty('--x',pos.x+'%');lamp.style.setProperty('--y',pos.y+'%');};
  const go=(x,y,d=.6)=>gsap.to(pos,{x,y,duration:d,ease:'power2.out',overwrite:true,onUpdate:put});
  let held=false;
  lamp.addEventListener('pointermove',e=>{held=true;const r=lamp.getBoundingClientRect();go((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);});
  ['pointerleave','pointercancel','pointerup'].forEach(n=>lamp.addEventListener(n,()=>{gsap.killTweensOf(pos);held=false;}));
  const seen={isActive:false};new IntersectionObserver(e=>seen.isActive=e[e.length-1].isIntersecting).observe(lamp);
  gsap.ticker.add(t=>{if(!seen.isActive||held)return;pos.x+=(50+36*Math.sin(t*.8)-pos.x)*.05;pos.y+=(50+34*Math.sin(t*1.3)-pos.y)*.05;put();});

  /* hero: depth on pointer and on scroll */
  const layers=[['.poster:not(.front),.poster.front',9],['.name',-22]];
  if(matchMedia('(hover:hover)').matches){const q=layers.map(([s,a])=>[gsap.quickTo(s,'x',{duration:.9,ease:'power3'}),a]);
    $('.hero').addEventListener('pointermove',e=>q.forEach(([f,a])=>f((e.clientX/innerWidth-.5)*a)));}
  const out={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
  gsap.timeline({scrollTrigger:out}).to('.poster',{yPercent:9,ease:'none'},0).to('.w1',{xPercent:-34,rotation:-9,ease:'none'},0).to('.w2',{xPercent:34,rotation:9,ease:'none'},0);
  gsap.from('.poster',{scale:1.09,transformOrigin:'50% 25%',duration:1.7,ease:'expo.out'});
  gsap.from('.line,.hero .btn,.hero-roles',{opacity:0,duration:.6,delay:1.05,stagger:.12});

  /* the three worlds rip open */
  const pen=(t,s,at)=>t.fromTo(`${s} .pen path`,{strokeDashoffset:1},{strokeDashoffset:0,duration:.35,ease:'none'},at);
  gsap.set('.pen path',{strokeDasharray:1,strokeDashoffset:1});
  const tl=gsap.timeline({defaults:{ease:'power1.in'},scrollTrigger:{trigger:'.worlds',start:'top top',end:'+=420%',pin:true,scrub:.5}});
  pen(tl,'.build',0);
  const ripOpen=(a,b,at)=>{
    tl.set(a,{className:`world ${a.slice(1)} ripping`},at)
      .to(`${a} .l`,{rotation:-13,duration:.55},at).to(`${a} .r`,{rotation:13,duration:.55},at)
      .to(`${a} .l`,{xPercent:-75,yPercent:28,rotation:-34,duration:.6},at+.55).to(`${a} .r`,{xPercent:75,yPercent:28,rotation:34,duration:.6},at+.55)
      .set(a,{autoAlpha:0},at+1.16)
      .fromTo(`${b} .man`,{scale:1.22,transformOrigin:'50% 100%'},{scale:1,duration:1.1,ease:'power2.out'},at+.05)
      .fromTo(`${b} .big`,{scale:.72},{scale:1,duration:1.1,ease:'power2.out'},at+.05);
    pen(tl,b,at+1.05);
  };
  ripOpen('.build','.guard',.6);ripOpen('.guard','.restore',2.4);
  tl.to({}, {duration:.55});

  /* film strip: runs by itself, speeds up and reverses with the scroll, holds still under a finger or pointer */
  const reel=$('.reel'),film=$('.film'),frames=$('.frames');
  for(let i=0;i<2;i++){const f=frames.cloneNode(true);f.setAttribute('aria-hidden','true');$$('img',f).forEach(x=>x.alt='');reel.append(f);}
  const run=gsap.to(reel,{yPercent:-100/3,duration:30,ease:'none',repeat:-1});run.totalTime(300);
  let hold=false,dir=1,rate=1,on=false;
  new IntersectionObserver(e=>on=e[e.length-1].isIntersecting).observe(film);
  film.addEventListener('pointerenter',()=>hold=true);['pointerleave','pointerup','pointercancel'].forEach(n=>film.addEventListener(n,e=>{if(n!=='pointerup'||e.pointerType!=='mouse')hold=false;}));
  let lastY=scrollY;
  gsap.ticker.add(()=>{const v=scrollY-lastY;lastY=scrollY;if(Math.abs(v)>1)dir=v>0?1:-1;
    const want=!on?0:Math.abs(v)>1?dir*(1+Math.min(5,Math.abs(v)*.12)):hold?0:dir;rate+=(want-rate)*.08;run.timeScale(rate);if(run.totalTime()<60)run.totalTime(run.totalTime()+240);});

  /* football: the ball leads you to the goal */
  const track=$('.track'),ball=$('.ball'),dist=()=>track.scrollWidth-innerWidth;
  const end=()=>{const k=$('.goal img'),g=$('.goal'),w=k.offsetWidth;return{x:g.offsetLeft+g.offsetWidth/2-w/2-ball.clientWidth*.1,y:g.offsetTop+g.offsetHeight-k.offsetHeight*.38};};
  const size=()=>ball.getBoundingClientRect().width||70;
  const st={trigger:'.football',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true};
  const ft=gsap.timeline({defaults:{ease:'none'},scrollTrigger:st});
  ft.to(track,{x:()=>-dist(),duration:1},0)
    .fromTo(ball,{x:()=>innerWidth*.62},{x:()=>end().x-size()*.35,duration:.97},0)
    .fromTo(ball,{rotation:0},{rotation:()=>dist()/size()*70,duration:.97},0);
  const floor=()=>innerHeight-size()-32, hop=6;
  gsap.set(ball,{y:floor});
  for(let i=0;i<hop;i++){const d=.9/hop/2;
    ft.fromTo(ball,{y:floor},{y:()=>floor()-innerHeight*[.5,.34,.6,.3,.55,.4][i],duration:d,ease:'power2.out',immediateRender:false},i*2*d);
    if(i<hop-1)ft.to(ball,{y:floor,duration:d,ease:'power2.in'},(i*2+1)*d);}
  ft.to(ball,{y:()=>end().y-size()*.3,duration:.13,ease:'power1.in'},.84)
    .from('.goal img',{x:70,duration:.08},.88)
    .fromTo('.saved',{scale:0},{scale:1,duration:.03,ease:'back.out(3)'},.97);

  /* receipt prints out */
  gsap.from('.receipt',{yPercent:-101,ease:'steps(26)',duration:2.2,scrollTrigger:{trigger:'.slot',start:'top 72%'}});

  addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());

  /* in-page links must account for pinned distance */
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();
    const s=ScrollTrigger.getAll().find(x=>x.trigger===t&&x.pin);const y=t.id==='top'?0:s?s.start:t.getBoundingClientRect().top+scrollY;scrollTo({top:y,behavior:Math.abs(y-scrollY)>innerHeight*3?'instant':'smooth'});t.setAttribute('tabindex','-1');t.focus({preventScroll:true});});
}
}
