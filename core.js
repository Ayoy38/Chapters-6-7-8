'use strict';
const $stage = document.getElementById('stage');
function fit(){ const k=Math.min(innerWidth/1600, innerHeight/900); $stage.style.transform=`translate(-50%,-50%) scale(${k})`; $stage.dataset.k=k; }
addEventListener('resize',fit); fit();

const store = {
  get(){ try{return JSON.parse(localStorage.getItem('windrush'))||{}}catch(e){return {}} },
  set(v){ try{localStorage.setItem('windrush',JSON.stringify(v))}catch(e){} }
};
const state = Object.assign({done:[],open:[],color:'green',muted:false}, store.get());
const save = () => store.set(state);

/* ---------- sound (made in the browser, no files) ---------- */
let actx;
function audio(){ if(state.muted) return null; actx = actx || new (window.AudioContext||window.webkitAudioContext)(); if(actx.state==='suspended') actx.resume(); return actx; }
function tone(f,d=.15,delay=0,type='triangle',v=.18){
  const a=audio(); if(!a) return; const o=a.createOscillator(), g=a.createGain(), t=a.currentTime+delay;
  o.type=type; o.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t+d);
}
function noise(d=1.5,freq=500,v=.22){
  const a=audio(); if(!a) return; const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate), x=b.getChannelData(0);
  for(let i=0;i<x.length;i++) x[i]=Math.random()*2-1;
  const s=a.createBufferSource(), f=a.createBiquadFilter(), g=a.createGain(), t=a.currentTime;
  s.buffer=b; f.type='bandpass'; f.frequency.value=freq; g.gain.setValueAtTime(.001,t); g.gain.linearRampToValueAtTime(v,t+d*.3); g.gain.linearRampToValueAtTime(.001,t+d);
  s.connect(f).connect(g).connect(a.destination); s.start(t);
}
const sfx = {
  click:()=>tone(520,.07),
  good:()=>{tone(660,.15);tone(880,.2,.12)},
  bad:()=>{tone(220,.25,0,'sawtooth',.1);tone(170,.3,.18,'sawtooth',.1)},
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,i*.13)),
  hit:()=>{tone(130,.18,0,'sine',.5);noise(.12,1200,.3)},
  wind:(d=2,v=.25)=>noise(d,550,v)
};

/* ---------- scene helpers ---------- */
let $scene, timers=[], loops=[], current='';
function wait(ms){ return new Promise(r=>timers.push(setTimeout(r,ms))); }
function loop(fn){ const h={on:true}; let last=performance.now();
  (function f(t){ if(!h.on) return; const dt=Math.min(.05,Math.max(0,(t-last)/1000)); last=t; if(fn(dt)!==false) requestAnimationFrame(f); })(last);
  loops.push(h); return h; }
function el(tag, cls, parent, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; (parent||$scene).appendChild(e); return e; }
function css(e, o){ for(const k in o){ const v=o[k]; e.style[k] = typeof v==='number' && !['opacity','zIndex','scale'].includes(k) ? v+'px' : v; } return e; }
function img(name, x, y, w, parent, h){ const e=el('img','abs',parent); e.src=name+'.webp'; e.draggable=false; css(e,{left:x,top:y,width:w}); if(h) css(e,{height:h}); return e; }
function div(x,y,w,h,parent,cls){ const e=el('div',cls||'abs',parent); css(e,{left:x,top:y}); if(w!=null) css(e,{width:w}); if(h!=null) css(e,{height:h}); return e; }
function button(text, o, fn, parent){ const b=el('button','btn '+(o.cls||''),parent,text); const {cls,...pos}=o; css(b,pos); b.onclick=()=>{ if(b.disabled) return; sfx.click(); fn(b); }; return b; }
function move(e, to, ms, ease='ease-in-out'){ e.style.transition=`all ${ms}ms ${ease}`; void e.offsetWidth; css(e,to); return wait(ms).then(()=>{e.style.transition=''}); }
function layer(){ return el('div','layer'); }
function toast(text, good=true){ document.querySelectorAll('.toast').forEach(t=>t.remove()); const t=el('div','toast'+(good?'':' no'),$scene,text); good?sfx.good():sfx.bad(); setTimeout(()=>t.remove(),1600); }
function confetti(){ const c=['#ffd21f','#ff8a1f','#1682e8','#35b52d','#e2543b','#b05ce0'];
  for(let i=0;i<90;i++){ const p=div(Math.random()*1600,-40-Math.random()*300,null,null,$scene,'conf'); p.style.background=c[i%6]; p.style.setProperty('--x',(Math.random()*300-150)+'px'); p.style.animationDelay=Math.random()*.6+'s'; setTimeout(()=>p.remove(),3500); } }
function modal(html, buttons, width=1100){
  const d=el('div','dim'); const c=el('div','card pop',d,html); css(c,{left:(1600-width)/2+(current[0]==='s'?60:0),width,top:'50%'}); c.style.transform='translateY(-50%)';
  const row=el('div','',c); css(row,{display:'flex',gap:30,justifyContent:'center',marginTop:26,marginBottom:8});
  buttons.forEach(([t,fn,cls])=>{ const b=button(t,{cls},()=>{ d.remove(); fn&&fn(); },row); b.style.position='static'; });
  return d;
}
function airLines(parent,x,y,w,h,n,speed=.9,dist=260,len=130){
  const g=div(x,y,w,h,parent); g.style.pointerEvents='none'; g.style.zIndex=9;
  for(let i=0;i<n;i++){ const a=div(Math.random()*w*.3,h*(i+.5)/n,len*(.6+Math.random()*.6),null,g,'air'); a.style.setProperty('--s',speed+'s'); a.style.setProperty('--d',dist+'px'); a.style.animationDelay=(Math.random()*speed)+'s'; }
  return g;
}
/* fan seen from the side, blowing to the right. h = height */
function fan(parent,x,y,h){
  const w=h*253/420, f=div(x,y,w,h,parent);
  const hole=div(w*.50,h*.09,w*.38,h*.62,f); const b=img('fan_blades',0,0,'100%',hole); b.classList.add('spin');
  hole.style.transform='rotate(4deg)';
  img('fan_stand',0,0,w,f);
  f.speed=s=>{ f.classList.toggle('on',s>0); if(s) b.style.setProperty('--s',(.9/s)+'s'); };
  return f;
}
/* sail car built from its parts. W = body width. returns element W x 1.29W */
function car(parent,x,y,W,opt={}){
  const o=Object.assign({color:state.color,body:true,axles:2,wheels:4,mast:true,tape:false,sail:'flat'},opt);
  const c=div(x,y,W,W*1.29,parent); c.wheelsEl=[];
  const wheel=(cx,far)=>{ const d=W*(far?.21:.25); const e=img('wheel',cx-d/2,W*(far?1.14:1.17)-d/2,d,c); e.style.zIndex=far?1:4; if(far) e.style.filter='brightness(.55)'; c.wheelsEl.push(e); };
  if(o.wheels>2){ wheel(W*.27,true); } if(o.wheels>3){ wheel(W*.87,true); }
  if(o.mast){ const m=img('mast',W*.40,W*.08,W*.07,c,W*.84); m.style.zIndex=2; }
  if(o.body){ const b=img('car_body_'+o.color,0,W*.82,W,c,W*.37); b.style.zIndex=3; }
  for(let i=0;i<o.axles;i++){ const a=div((i?W*.8:W*.2)-W*.035,W*1.135,W*.07,W*.07,c); css(a,{borderRadius:'50%',background:'#d9a15a',zIndex:6,border:'2px solid #8a5a22'}); }
  if(o.wheels>0) wheel(W*.2); if(o.wheels>1) wheel(W*.8);
  c.querySelectorAll('div').forEach(a=>{ if(o.wheels>0) a.style.zIndex=6; });
  c.sailEl=null;
  c.setSail=k=>{ if(c.sailEl) c.sailEl.remove(); c.sailEl=null; if(!k) return;
    const big=k==='large', sw=W*(big?.80:.56);
    const s=img(big?'sail_large':k==='full'?'sail_full':'sail_flat', W*.42, big?-W*.04:W*.12, sw, c, big?W*.86:W*.62);
    s.style.transform='scaleX(-1)'; s.style.zIndex=5; c.sailEl=s; };
  c.setSail(o.sail);
  if(o.tape){ const t=div(W*.385,W*.74,W*.1,W*.09,c); css(t,{background:'#f6dc8ccc',borderRadius:6,zIndex:7,rotate:'-8deg'}); }
  c.roll=px=>c.wheelsEl.forEach(w=>{ w.style.transition=`rotate ${px.ms}ms ease-out`; w.style.rotate=(px.dist/(W*.125))*57.3+'deg'; });
  return c;
}

/* ---------- navigation ---------- */
const STAGES=[
  {id:'s1',name:'No Hands Challenge'},{id:'s2',name:'The Invisible Power'},{id:'s3',name:'Push or Pull?'},{id:'s4',name:'Force Arcade'},
  {id:'s5',name:'Push Power Challenge'},{id:'s6',name:'Wind Garage'},{id:'s7',name:'Wind Racing Lab'},{id:'s8',name:'Apply'}];
const PARTS=[['s1','car_body_green','Car body'],['s2','axle_rod','Wooden rods'],['s3','tape_roll','Adhesive tape'],['s4','wheel','Four wheels'],['s5','sail_flat','Sail']];
const SCENES={};
const unlocked=i=> i===0 || state.done.includes(STAGES[i-1].id) || state.done.includes(STAGES[i].id) || state.open.includes(STAGES[i].id);

function go(name, arg){
  timers.forEach(clearTimeout); timers=[]; loops.forEach(l=>l.on=false); loops=[];
  current=name; $stage.innerHTML=''; $scene=document.createElement('div'); $scene.id='scene'; $stage.appendChild($scene);
  const idx=STAGES.findIndex(s=>s.id===name);
  SCENES[name](arg);
  if(idx>=0) chrome(idx);
  corner();
}
function bg(name){ $scene.style.backgroundImage=`url(${name}.webp)`; }
function corner(){
  const s=el('button','round',$stage,state.muted?'🔇':'🔊'); css(s,{right:16,top:14});
  s.onclick=()=>{ state.muted=!state.muted; save(); s.textContent=state.muted?'🔇':'🔊'; if(state.muted&&actx) actx.suspend(); sfx.click(); };
  if(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen){
    const f=el('button','round',$stage,'⛶'); css(f,{right:104,top:14});
    f.onclick=()=>{ const d=document, r=d.documentElement; (d.fullscreenElement||d.webkitFullscreenElement) ? (d.exitFullscreen||d.webkitExitFullscreen).call(d) : (r.requestFullscreen||r.webkitRequestFullscreen).call(r); };
  }
}
let nextBtn;
function chrome(i){
  const side=el('div','',$stage); side.id='side'; let tip;
  const showTip=(t,e)=>{ tip&&tip.remove(); tip=el('div','',$stage,t); tip.id='tip'; css(tip,{top:e.offsetTop+20}); const x=tip; setTimeout(()=>x.remove(),1800); };
  STAGES.forEach((s,k)=>{
    const open=unlocked(k), b=el('div','step'+(k===i?' now':'')+(open?'':' locked'),side);
    b.title=s.name; img('icon_'+(k+1),0,0,'',b); el('b','',b, state.done.includes(s.id)?'✅':open?'':'🔒');
    let hold;
    b.onpointerdown=()=>{ if(!open) hold=setTimeout(()=>{ state.open.push(s.id); save(); sfx.win(); go(s.id); },3000); };
    b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearTimeout(hold);
    b.onclick=()=>{ if(open){ sfx.click(); if(k!==i) go(s.id); else showTip(s.name,b); } else showTip('🔒 '+s.name,b); };
  });
  const bar=el('div','',$stage); bar.id='bar'; el('i','',bar).style.width=(state.done.length/8*100)+'%';
  const have=PARTS.filter(p=>state.done.includes(p[0]));
  if(have.length && i<5){ const box=el('div','',$stage,'🧰'); box.id='box'; have.forEach(p=>img(p[1],0,0,'',box).title=p[2]); }
  const nav=(t,right,fn,title)=>{ const b=el('button','round',$stage,t); css(b,{right,bottom:16}); b.title=title; b.onclick=()=>{sfx.click();fn()}; return b; };
  nav('⏮',280,()=>go(i?STAGES[i-1].id:'opening'),'Previous');
  nav('🔁',192,()=>go(STAGES[i].id),'Replay');
  nav('🏠',104,()=>go('opening'),'Home');
  nextBtn=nav('⏭',16,()=>go(i<7?STAGES[i+1].id:'ending'),'Next');
  const can = state.done.includes(STAGES[i].id);
  nextBtn.disabled=!can; nextBtn.style.opacity=can?1:.4;
}
function complete(id){ if(!state.done.includes(id)){ state.done.push(id); save(); } if(nextBtn){ nextBtn.disabled=false; nextBtn.style.opacity=1; } }

/* big Observation + Conclusion screen, then the reward */
function conclude(id, obs, con, extra){
  const i=STAGES.findIndex(s=>s.id===id), part=PARTS.find(p=>p[0]===id);
  const d=modal(`<div class="tag y" style="position:static;display:inline-block">👀 OBSERVATION</div><p class="say" style="margin:14px 0 26px">${obs}</p>
    <div class="tag" style="position:static;display:inline-block;background:#35b52d">💡 CONCLUSION</div><p class="say" style="margin-top:14px;color:#0f6b14">${con}</p>${extra||''}`,
    [['🔁 Again',()=>go(id),'white'], [part?'Collect your part 🎁':'Next ➜', ()=>{
      complete(id);
      if(!part) return go(i<7?STAGES[i+1].id:'ending');
      sfx.win(); confetti();
      modal(`<p class="say">You got: ${part[2]}!</p><img src="${part[1]}.webp" style="position:static;height:240px;max-width:600px;object-fit:contain;margin-top:20px">`,
        [['Stay here',null,'white'],['Next stage ➜',()=>go(STAGES[i+1].id),'green']],760);
    },'green']],1180);
  return d;
}

/* ---------- menus ---------- */
SCENES.chapters=()=>{
  bg('bg_chapters');
  const t=el('div','title',$scene,'Grade 4 Science'); t.style.fontSize='54px';
  const mk=(x,pic,label,fn,locked)=>{ const b=el('button','choose'+(locked?' lock':''),$scene); css(b,{left:x,top:200,width:490}); img(pic,0,0,490,b).style.height='345px'; b.querySelector('img').style.objectFit='cover'; b.querySelector('img').style.borderRadius='24px'; el('span','',b,label); b.style.fontSize='1px'; b.onclick=fn; b.querySelector('span').style.fontSize='28px'; };
  mk(50,'card_ch6','Chapter 6 · Force of Wind',()=>{sfx.click();go('lessons')});
  mk(555,'card_ch7','Chapter 7 · Force of Rubber',()=>{sfx.click();go('lessons7')});
  mk(1060,'card_ch8','Chapter 8 · Secrets Beneath Our Feet',()=>{sfx.click();go('c8open')});
};
SCENES.lessons=()=>{
  bg('bg_lessons'); img('logo_wind_force',560,0,480);
  const mk=(x,y,w,h,pic,label,fn,locked)=>{ const b=el('button','choose'+(locked?' lock':''),$scene); css(b,{left:x,top:y,width:w}); const p=img(pic,0,0,w,b); css(p,{height:h,objectFit:'contain'}); el('span','',b,label); b.onclick=fn; };
  const soon=()=>{sfx.bad();toast('Coming soon!',false)};
  mk(150,250,620,280,'card_lesson1','▶ Lesson 1',()=>{sfx.click();go('opening')});
  mk(830,250,620,280,'card_lesson2','▶ Lesson 2',()=>{sfx.click();go(firstOpen2())});
  mk(870,600,460,200,'card_exercise','▶ General Exercise',()=>{sfx.click();go('g1')});
  const kb=el('button','choose',$scene); css(kb,{left:270,top:600,width:460});
  kb.innerHTML='<div style="height:200px;border-radius:34px;border:7px solid #ffd21f;background:linear-gradient(135deg,#fff8e1,#ffd36b);box-shadow:0 14px 14px #0005;display:flex;align-items:center;justify-content:center;gap:16px;font-size:100px">🔑<div style="font-size:44px;font-weight:700;color:#0f4c96;text-align:left;line-height:1.1">Science<br>Keys</div></div><span>▶ Keys</span>';
  kb.onclick=()=>{sfx.click();go('keys')};
  button('⬅ Chapters',{cls:'small blue',left:30,top:24},()=>go('chapters'));
};
SCENES.opening=()=>{
  bg('bg_opening');
  img('flag',250,330,150).classList.add('wave'); img('flag',1340,300,170).classList.add('wave');
  const f=fan($scene,60,380,330); f.speed(1); airLines($scene,250,430,100,160,4,1.1,300);
  const f2=fan($scene,1400,470,230); f2.style.transform='scaleX(-1)'; f2.speed(1);
  const c=car($scene,655,368,285,{sail:'full'}); c.sailEl.classList.add('sway'); c.sailEl.style.scale='-1 1'; c.sailEl.style.transform='';
  const w=img('wind_peek',1150,250,330); w.classList.add('float'); w.style.opacity=.72;
  img('toolbox',120,660,270);
  img('logo_wind_rush',500,10,600).classList.add('pop');
  for(let i=0;i<7;i++){ const l=img('leaf',-80,150+Math.random()*500,34+Math.random()*30); const sp=90+Math.random()*120; let x=-80-Math.random()*1600, y=parseFloat(l.style.top), t=Math.random()*6;
    loop(dt=>{ x+=sp*dt; t+=dt*3; if(x>1650) x=-80; l.style.left=x+'px'; l.style.top=(y+Math.sin(t)*30)+'px'; l.style.rotate=(t*30)+'deg'; }); }
  const tag=el('div','tag',$scene,'Grade 4 · Chapter 6 · Lesson 1 · Wind-Powered Cars'); css(tag,{left:'50%',translate:'-50% 0',top:312,fontSize:28});
  button('▶ START YOUR ADVENTURE',{cls:'center yellow',bottom:36,fontSize:42,padding:'18px 46px'},()=>{ let i=0; while(i<7&&state.done.includes(STAGES[i].id)) i++; go(STAGES[i].id); });
  button('🔄 New class',{cls:'small white',right:30,bottom:30},()=>modal('<p class="say">Start again for a new class?</p><p class="med">All stages will be locked again.</p>',[['Cancel',null,'white'],['Yes, restart',()=>{state.done=[];state.open=[];state.color='green';resetL2();save();go('opening')},'']],800));
  button('⬅ Lessons',{cls:'small blue',left:30,top:24},()=>go('lessons'));
};
