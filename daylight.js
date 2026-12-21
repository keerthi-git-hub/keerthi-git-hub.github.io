'use strict';
const $=sel=>document.querySelector(sel), all=sel=>[...document.querySelectorAll(sel)];
const cases=[
{question:'Which categories have the most apps?',text:'I grouped apps by category. Education had 82,335 more listings than Music & Audio.',metric:'App records by category · Top five',data:[['Education',235575],['Music & Audio',153240],['Tools',137722],['Business',136040],['Entertainment',135172]],url:'google-play-store-data-analysis/blob/main/PRE%20PLACEMENT%20PROJECT%20-GOOGLE%20PLAY%20STORE%20DATA.ipynb'},
{question:'Which city had the highest total cost?',text:'I compared rents including fees. São Paulo averaged R$65.59 more per listing than Belo Horizonte.',metric:'Average total cost per listing (R$)',data:[['São Paulo',6380.83],['Belo Horizonte',6315.24],['Rio de Janeiro',4611.68],['Campinas',3173.28],['Porto Alegre',2989.78]],url:'brazil-house-data-analysis/blob/main/da203s20_keerthi_h_c5_s3_practice.ipynb'},
{question:'How did credit compare with price?',text:'I compared the two medians. Credit exceeded the price of goods by 63,040.5 units. Individual loans varied.',metric:'Median amounts in original dataset units',data:[['Credit',513040.5],['Goods price',450000],['Total income',144000]],url:'loan-repay_customer-data/blob/main/da203s20_keerthi_h_c5_s4_practice.ipynb'}];
const buttons=all('#catalog button');
const card=$('#case');
let activeStudy=-1;
function showCase(i,focus=false){
 activeStudy=i;
 const detail=$('#studyDetail'), gallery=$('#gallery');
 gallery.hidden=i>=0; detail.hidden=i<0;
 buttons.forEach((b,n)=>b.setAttribute('aria-expanded',String(n===i)));
 if(i<0)return;
 const selected=buttons[i];
 $('#studyName').textContent=selected.querySelector('strong').textContent;
 $('#studyArt').src=selected.querySelector('img').src;
 $('#sampleSize').textContent=selected.querySelector('.eyebrow').textContent;
 $('.studyIndex').textContent='0'+(i+1)+' / 03';
 if(focus)$('#studyName').focus({preventScroll:true});
 const c=cases[i];

 const rows=c.data.map(([key,n])=>'<div class="bar"><span>'+key+'</span><div><i style="width:'+(100*n/c.data[0][1])+'%"></i></div><b>'+n.toLocaleString('en-US',{minimumFractionDigits:i===1?2:0})+'</b></div>').join('');
 card.classList.remove('show');
 card.innerHTML='<h3>'+c.question+'</h3><p>'+c.text+'</p><div class="chart"><small>'+c.metric+'</small>'+rows+'</div><a class="textlink" target="_blank" rel="noopener" href="https://github.com/keerthi-git-hub/'+c.url+'">View notebook on GitHub <svg class="ne"><use href="#arr"/></svg></a>';
 requestAnimationFrame(()=>card.classList.add('show'));
}
function closeStudy(){
 const restore=activeStudy;
 stopTour();showCase(-1);
 if(restore>=0)buttons[restore].focus({preventScroll:true});
}
$('#allStudies').onclick=closeStudy;
$('#otherStudy').onclick=()=>{stopTour();showCase((activeStudy+1)%3)};
showCase(-1);

const scenes=all('.chapter'),roles=all('.employer'),menu=$('#menu');
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(hover:hover) and (pointer:fine)');
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
function selectRole(n){
 const pieces=$('.models');
 pieces.classList.toggle('selling',!!n);
 pieces.querySelector('.note').textContent=n?'Client demos':'Travel technology';
 setFlip(pieces,false);
 roles.forEach((tab,i)=>{tab.setAttribute('aria-pressed',String(i===n));document.getElementById(tab.getAttribute('aria-controls')).hidden=(n!==i)});
}

// A short, self-contained flight. Wings rotate on separate hinges, with depth and
// bank derived from the flight path. All textures are drawn once at high resolution.
const flight=(()=>{
 const tau=2*Math.PI, rnd=(a,b)=>a+(b-a)*Math.random(),cap=v=>Math.max(0,Math.min(v,1));
 let surface=null,frameID=0,source=null,sprites;
 function tile(w,h,paint){
  const c=document.createElement('canvas');c.width=w*2;c.height=h*2;
  const g=c.getContext('2d');g.scale(2,2);paint(g);return c;
 }
 function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
 function wing([deep,a,b,vein]){
  return tile(106,154,g=>{
   g.lineJoin='round';g.lineCap='round';
   const shape=(d,fill,edge,width=1.6)=>{
    let q=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(q)}
    if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke(q)}
   };
   const colour=g.createLinearGradient(0,91,84,12);
   colour.addColorStop(0,deep);colour.addColorStop(.55,a);colour.addColorStop(.91,b);colour.addColorStop(1,'#fff0b8');
   shape('M3 76 Q34 54 77 69 C98 86 92 104 83 108 Q84 122 71 123 Q65 136 54 132 Q44 145 35 135 Q23 138 17 121 Q9 116 3 76',vein,vein,2);
   shape('M5 79 Q66 56 82 81 Q87 98 76 106 Q62 131 34 124 Q12 119 5 79',colour);
   for(const [x,y] of [[31,128],[51,129],[68,119],[81,99]]){shape('M4 79 Q'+x*.68+' 94 '+x+' '+y,null,vein,1.3);dot(g,x,y,2.7,'#fff7db')}
   shape('M2 76 C3 49 55 3 95 6 C110 11 85 44 87 55 C97 70 72 92 59 90 Q22 94 2 79',vein,vein,2);
   shape('M3 76 C8 52 53 13 79 15 Q79 23 67 40 Q77 50 74 56 Q80 66 66 78 Q47 94 3 76',colour);
   for(let d of ['M5 76 Q55 48 67 40','M4 76 Q51 72 75 55','M5 76 Q54 82 70 74','M6 75 Q29 40 61 19','M21 58 Q47 47 49 34'])shape(d,null,vein,1.5);
   for(let [x,y,r] of [[89,13,3.4],[85,23,2.2],[80,32,2],[78,44,2.3],[81,55,2.7],[80,64,2],[75,72,2.4],[67,80,2],[58,85,1.8],[44,88,1.5]])dot(g,x,y,r,'#fff6da');
   shape('M17 55Q47 20 76 16',null,'#ffecba99',1.8);
  });
 }
 function daisy([base,light,core],count){
  return tile(128,128,g=>{
   g.translate(64,64);
   const petal=g.createLinearGradient(0,0,4,-55);
   petal.addColorStop(0,base);petal.addColorStop(.64,light);petal.addColorStop(1,'#fff5e0');
   for(let i=0;i<count;i++){
    g.rotate(tau/count);g.fillStyle=petal;g.strokeStyle='#a84a283d';g.lineWidth=1.05;g.beginPath();
    g.moveTo(0,0);g.bezierCurveTo(-7,-12,-29,-55,-4,-57);g.quadraticCurveTo(0,-54,4,-57);
    g.bezierCurveTo(24,-55,12,-14,0,0);g.stroke();g.fill();
    g.beginPath();g.moveTo(-2,-10);g.quadraticCurveTo(-5,-26,-2,-46);g.strokeStyle='#ffffff9c';g.stroke();
   }
   dot(g,0,2,13,'#8d4d2d');dot(g,0,0,13,core);
   for(let i=1;i<42;i++){const r=Math.sqrt(i)*1.78;dot(g,r*Math.cos(i*2.4),r*Math.sin(i*2.4),1.35,i%2?'#fff0ac':'#b86a22')}
  });
 }
 function makeSprites(){
  const wings=[['#d75618','#ff9738','#ffe795','#5d2e19'],['#bb4f54','#f47e64','#ffd9a2','#77313a'],['#195953','#66bf9f','#f7edb3','#183b33'],['#c9771b','#ffcc51','#ffffc8','#744125']].map(wing);
  const flowers=[['#e8572d','#ffa87f','#9a4629'],['#e8b361','#fffdf3','#ffba31'],['#fa9326','#ffce61','#713817'],['#c84950','#ff9f9e','#ffb233']].map((p,i)=>daisy(p,i===1?13:9));
  const specks=['#ff956d','#f2c158','#97b48b','#fffdf5'].map(c=>tile(52,70,g=>{
   const paint=g.createLinearGradient(15,62,37,12);paint.addColorStop(0,c);paint.addColorStop(1,'#fff3cb');
   g.fillStyle=paint;g.strokeStyle=c;const shape=new Path2D('M9 62Q-1 15 44 7 Q46 56 9 62');g.fill(shape);g.stroke(shape)
  }));
  return {wings,flowers,specks}
 }
 function clear(){
  cancelAnimationFrame(frameID);frameID=0;surface?.remove();surface=null;source=null;
 }
 function burst(button){
  clear();if(reduced.matches||document.hidden)return;
  const box=button.getBoundingClientRect(),w=innerWidth,h=innerHeight,x=box.left+box.width*.5,y=box.top+box.height*.5;
  const small=w<680||h<480, size=Math.min(1.25,Math.max(.65,Math.min(w,h)/760));
  const dir=x<w/2?1:-1,unit=Math.min(w,h),ratio=Math.max(1,Math.min(2,devicePixelRatio,Math.sqrt(2900000/(w*h))));
  source=button;surface=document.createElement('canvas');surface.id='petal-flight';surface.setAttribute('aria-hidden','true');
  surface.width=Math.round(w*ratio);surface.height=Math.round(h*ratio);
  const g=surface.getContext('2d');if(!g){clear();return}g.imageSmoothingQuality='medium';
  document.body.appendChild(surface);sprites ||= makeSprites();
  // Fan out from the button, alternating high glides with lower, sweeping paths.
  const paths=[[.97,.19,.49,-.42],[.06,.24,-.31,-.24],[.89,.9,.14,.35],
    [.49,.01,-.05,-.71],[.06,.75,-.32,.19],[.97,.57,.62,.02],
    [.36,.93,-.26,.48],[.23,.06,-.23,-.63],[.78,.13,.24,-.65],
    [.1,.46,-.37,-.04],[.7,.85,.35,.15]];
  const bugs=paths.slice(0,small?7:11).map(([endX,endY,bend,lift],i)=>{
   const first=i===0,towards=(endX>(dir===1?x/w:1-x/w)?1:-1)*dir;
   return {i,delay:first?0:rnd(.02,.35),life:first?3.04:rnd(2.13,3.1),
    mx:w*(dir===1?endX:1-endX),my:h*endY,
    z:first?.94:rnd(.24,.84),fx:(bend+rnd(-.035,.035))*dir*w,fy:(lift+rnd(-.04,.04))*h,
    phase:rnd(0,tau),frequency:rnd(23,35),towards,amp:rnd(.028,.069)*unit};
  }).sort((a,b)=>a.z-b.z);
  const chips=Array.from({length:small?40:76},(_,i)=>{
   const theta=i*2.39996,flower=i%4===0,glint=i%4===3,force=rnd(.15,.78)*unit;
   return {kind:flower?'flowers':glint?'spark':'specks', sprite:Math.floor(rnd(0,4)),delay:rnd(0,.26),life:rnd(1.22,2.54),
    dx:Math.cos(theta)*force+dir*w*rnd(-.02,.28),dy:Math.sin(theta)*force*.7-h*rnd(.2,.46),
    drop:h*rnd(.38,.91),spin:rnd(-6,6),twirl:rnd(2,9),phase:theta,s:size*(flower?rnd(21,68):glint?rnd(7,19):rnd(10,28))};
  });
  function butterfly(p,u,time){
   const v=1-u,landX=p.mx+w*p.towards*.13,landY=p.my-.18*h;
   const r=Math.sin(u*Math.PI);
   const xx=x*v**3+3*v*v*u*(x+p.fx)+3*v*u*u*p.mx+u**3*landX+p.amp*r*Math.sin(p.phase+u*11);
   const yy=y*v**3+3*v*v*u*(y+p.fy)+3*v*u*u*(p.my+h*.07)+u**3*landY+p.amp*r*Math.sin(u*9+p.phase);
   const bank=.4*Math.sin(p.phase+8*u),depth=.68+p.z*.49+.17*Math.cos(7*u+p.phase);
   const zoom=(.21+p.z*.27)*size*depth*cap(u*10),flap=.64+.61*Math.sin(time*p.frequency+p.phase);
   g.save();g.translate(xx,yy);g.rotate(.72*bank+p.towards*(.59-.37*Math.cos(u*7.5)+cap(p.fy/h*2.3)*1.42*(1-u)));g.scale(zoom,zoom);
   g.globalAlpha=cap(v*5);
   for(const sign of [-1,1]){
    const angle=flap+sign*bank;
    g.save();g.transform(sign*Math.max(.065,Math.cos(angle)),-.26*Math.sin(angle),0,.92,0,0);
    g.drawImage(sprites.wings[p.i%4],-1,-76,106,154);g.restore();
   }
   g.strokeStyle='#573523';g.lineWidth=1.7;g.beginPath();g.moveTo(-2,-14);g.quadraticCurveTo(-5,-30,-16,-35);g.moveTo(2,-14);g.quadraticCurveTo(5,-30,16,-35);g.stroke();
   g.fillStyle='#47241b';g.beginPath();g.ellipse(0,4,4.5,25,0,0,tau);g.fill();dot(g,0,-17,5,'#3b281d');dot(g,-1,-14,1.8,'#ffe8bb');g.restore();
  }
  const start=performance.now();
  function paint(now){
   if(!surface||document.hidden||reduced.matches){clear();return}
   const t=(now-start)*.001;
   g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,w,h);
   if(t<.52){g.save();g.globalAlpha=.66*(1-t/.52);g.strokeStyle='#e59b48';g.lineWidth=2.2;g.beginPath();g.arc(x,y,19+75*(1-(1-t/.52)**2),0,tau);g.stroke();g.restore()}
   for(const p of chips){
    const u=(t-p.delay)/p.life;if(u<0||u>1)continue;
    const out=1-(1-u)**3,s=p.s*cap(u*10);
    g.save();g.globalAlpha=cap((1-u)*2.2)*.96;
    g.translate(x+out*p.dx+Math.sin(p.phase+u*6)*u*34,y+out*p.dy+p.drop*u*u);
    g.rotate(p.phase+p.spin*u);
    if(p.kind==='spark'){
     g.fillStyle='#e8a547';g.scale(s,s);g.beginPath();g.moveTo(0,-1);
     for(let j=0;j<4;j++){g.quadraticCurveTo(.06,-.09,.72,0);g.rotate(Math.PI/2)}
     g.fill()
    }else{
     g.scale(1,.17+.83*Math.abs(Math.cos(u*p.twirl+p.phase)));
     g.drawImage(sprites[p.kind][p.sprite],-s/2,-s/2,s,s);
    }g.restore();
   }
   for(const p of bugs){const u=(t-p.delay)/p.life;if(u>=0&&u<1)butterfly(p,u,t)}
   if(t<3.6)frameID=requestAnimationFrame(paint);else clear()
  }
  frameID=requestAnimationFrame(paint);
 }
 window.addEventListener('resize',clear,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
 return {burst,clear,leave(piece){if(source&&piece.contains(source))clear()}};
})();

const clips=all('.motion').map(el=>{
 const video=el.querySelector('video'), canvas=el.querySelector('canvas'),slider=el.querySelector('input'), trigger=el.querySelector('button');
 const context=canvas.getContext('2d',{alpha:false}),stem=el.dataset.clip;
 let mediaFile, sheet=null,active=false,version=0,frame=119;
 function setFrame(n){
  frame=Math.max(0,Math.min(119,n));slider.value=frame;slider.style.setProperty('--val',frame/119*100+'%');
  slider.setAttribute('aria-valuetext','Frame '+(frame+1)+' of 120');
 }
 function draw(){
  if(!sheet||!sheet.naturalWidth)return;
  const w=sheet.naturalWidth/10,h=sheet.naturalHeight/12;
  context.drawImage(sheet,(frame%10)*w,Math.floor(frame/10)*h,w,h,0,0,canvas.width,canvas.height);
  canvas.hidden=false;
 }
 function scrub(n){
  video.pause();setFrame(n);
  if(!sheet){
   const small=innerWidth<950||navigator.deviceMemory<6;
   sheet=new Image();sheet.decoding='async';sheet.onload=draw;
   sheet.onerror=()=>{sheet=null;video.currentTime=frame/30};
   sheet.src='assets/'+stem+(small?'-small':'-grid')+'.webp';
  }
  draw();
 }
 function mediaLabel(){
  const stopped=video.paused||video.ended;
  const next=stopped?(frame===119?'Replay':'Play'):'Pause';
  trigger.innerHTML=icon(stopped?(frame===119?'refresh':'play'):'pauseIcon');
  trigger.setAttribute('aria-label',next+' 3D animation');
 }
 async function play(fromStart){
  const v=++version;
  if(fromStart||frame>=119)setFrame(0);
  try{
   if(frame>0 && /^https?:/.test(video.src) && (!video.seekable.length || video.seekable.end(0)<frame/30)){
    const src=video.src;
    mediaFile ||= fetch(src).then(r=>r.blob()).then(b=>URL.createObjectURL(b));
    try{const resolved=await mediaFile;if(v!==version)return;video.src=resolved}catch{mediaFile=null}
   }
   if(v!==version)return;
   video.currentTime=frame/30;
   await video.play();
   if(v!==version){return}
   canvas.hidden=true;
  }catch(e){if(v===version){scrub(119);mediaLabel()}}
 }
 function pause(){++version;video.pause();mediaLabel()}
 function progress(){
  if(!video.paused&&!video.ended){setFrame(Math.floor(video.currentTime*30));requestAnimationFrame(progress)}
 }
 video.addEventListener('playing',()=>{mediaLabel();progress()});
 video.addEventListener('pause',mediaLabel);
 video.addEventListener('ended',()=>{setFrame(119);mediaLabel()});
 slider.addEventListener('input',()=>{stopTour();pause();scrub(+slider.value);mediaLabel()});
 trigger.onclick=()=>{stopTour();if(video.paused||video.ended)play(false);else pause()};
 function enter(){
   if(active)return;
   active=true;
   if(!reduced.matches&&!document.hidden)play(true);
 }
 function leave(){
  if(!active)return;
  active=false;pause();
  if(sheet){sheet.onload=null;sheet.onerror=null;sheet=null}
 }
 setFrame(119);mediaLabel();
 return {enter,leave,pause,play,node:el,section:el.closest('.chapter'),video};
});
function setFlip(piece,on){
 const rear=piece.querySelector('.rear'),front=piece.querySelector('.front'),btn=piece.querySelector('.flip');
 const clip=clips.find(c=>piece.contains(c.node));
 piece.classList.toggle('flipped',on);
 rear.inert=!on;front.inert=on;
 btn.title=on?'Show original artwork':'Play 3D animation with butterflies and flowers';
 btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(on));btn.innerHTML=icon(on?'refresh':'play');
 if(on){clip.enter();if(reduced.matches)clip.play(true)}else {flight.leave(piece);clip.leave()}
}
all('.showpiece').forEach(piece=>{
 const btn=piece.querySelector('.flip');
 btn.onclick=()=>{
  stopTour();
  const opening=!piece.classList.contains('flipped');
  if(opening)flight.burst(btn);
  setFlip(piece,opening);
 };
 const v=piece.querySelector('video');
 v.addEventListener('ended',()=>{
  if(!piece.classList.contains('flipped'))return;
  if(piece.querySelector('.rear').contains(document.activeElement))btn.focus({preventScroll:true});
  setFlip(piece,false);
 });
 piece.querySelector('.replay').addEventListener('click',event=>{
  if(v.paused||v.ended)flight.burst(event.currentTarget);
 },true);
});
let current=-1,tick=0,target=null,navTimer=0;
const nearest=()=>scenes.reduce((n,s,i)=>s.getBoundingClientRect().top<=innerHeight*.43?i:n,0);
function mark(i){
 if(current===i)return;
 if(current===2 && activeStudy>=0)showCase(-1);
 current=i;
 scenes.forEach((s,n)=>s.classList.toggle('current',n===i));
 all('#nav a,.connect').forEach(a=>{
 if(a.hash==='#'+scenes[i].id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 });
 $('#current').textContent=String(i+1).padStart(2,'0');
 $('.count i span').style.width=(i+1)*20+'%';
 $('#prev').setAttribute('aria-label',i===0?'Go to contact':'Previous section');
 $('#next').setAttribute('aria-label',i===4?'Back to top':'Next section');
 document.body.classList.toggle('lower',i>0);
 clips.forEach(c=>{if(c.section!==scenes[i])setFlip(c.node.closest('.showpiece'),false)});
}
function sync(){
 tick=0;
 $('#siteHead').classList.toggle('frost',scrollY>24);
 if(target===null)mark(nearest());
 for(const c of clips)if(c.section===scenes[current] && c.node.closest('.showpiece').classList.contains('flipped')){
 const box=c.node.getBoundingClientRect();
 if(box.top<innerHeight*.88&&box.bottom>innerHeight*.1)c.enter();
 else c.leave();
 }
}
function schedule(){if(!tick)tick=requestAnimationFrame(sync)}
function openMenu(yes){
 menu.setAttribute('aria-expanded',String(yes));
 $('#nav').classList.toggle('open',yes);
}
function move(n,fromTour=false,push=false){
 if(!fromTour){stopTour();if(n===2 && activeStudy>=0)showCase(-1)}
 openMenu(false);
 const i=(n+scenes.length)%scenes.length;
 const dest=scenes[i],hash='#'+dest.id;
 if(push && location.hash!==hash)history.pushState({},'',hash);
 target=i;mark(i);clearTimeout(navTimer);
 const y=dest.getBoundingClientRect().top+scrollY;
 const far=Math.abs(y-scrollY)>innerHeight*1.45;
 if(!fromTour){dest.tabIndex=-1;dest.focus({preventScroll:true})}
 window.scrollTo({top:y,behavior:reduced.matches||far?'instant':'smooth'});
 if(far&&!reduced.matches)dest.animate([{opacity:.48,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,easing:'ease-out'});
 navTimer=setTimeout(()=>{target=null;sync()},880);schedule();
}
function manual(){target=null;stopTour();schedule()}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('scrollend',()=>{if(target!==null&&nearest()===target){target=null;schedule()}});
window.addEventListener('resize',schedule);

window.addEventListener('popstate',()=>move(Math.max(0,scenes.findIndex(s=>'#'+s.id===location.hash))));
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
 const n=scenes.findIndex(s=>'#'+s.id===a.hash);
 if(n>=0){e.preventDefault();move(n,false,true)}
}));
$('#prev').onclick=()=>move(current-1,false,true);
$('#next').onclick=()=>move(current+1,false,true);
menu.onclick=()=>{stopTour();openMenu(menu.getAttribute('aria-expanded')!=='true')};
document.addEventListener('click',e=>{
 if(!e.target.closest('header'))openMenu(false);
 if(e.target.closest('a:not([href^="#"])')){openMenu(false);stopTour()}
});
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='Escape'){if(current===2&&activeStudy>=0){closeStudy();return}stopTour();if(menu.getAttribute('aria-expanded')==='true'){openMenu(false);menu.focus()}return}
 if(e.target.matches('input'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const diff=e.key==='ArrowRight'?1:-1;
  if(current===2&&activeStudy>=0){stopTour();showCase((activeStudy+diff+3)%3,true);return}
  const group=[buttons,roles].find(g=>g.includes(e.target));
  if(group){const b=group[(group.indexOf(e.target)+diff+group.length)%group.length];if(group===roles)b.click();b.focus({preventScroll:true})}
  else move(current+diff,false,true);
 }else if(['Home','End'].includes(e.key))manual();
});
buttons.forEach((b,n)=>b.onclick=()=>{stopTour();showCase(n,true)});
roles.forEach((b,n)=>b.onclick=()=>{stopTour();selectRole(n)});
const tourStops=[[1,0,10800],[1,1,9100],[2,-1,6200],[2,0,8700],[2,1,8500],[2,2,8000],[3,0,11600],[4,0,6500]];
let touring=false,paused=false,step=0,clock,deadline,remaining,wasPlaying=false;
const tourButton=$('#toggleTour');
function stopTour(){clearTimeout(clock);touring=false;paused=false;$('.player').hidden=true;document.body.classList.remove('touring')}
function scheduleTour(){
 clearTimeout(clock);deadline=performance.now()+remaining;
 clock=setTimeout(()=>{if(++step<tourStops.length)runTour();else stopTour()},remaining);
}
function runTour(){
 const [n,which,ms]=tourStops[step];
 if(n===1)selectRole(which);
 if(n===2)showCase(which);
 if(current!==n)move(n,true);
 remaining=ms;scheduleTour();
}
function pauseTour(stop){
 if(!touring||paused===stop)return;
 const active=clips.find(c=>c.section===scenes[current]);
 paused=stop;
 if(stop){remaining=Math.max(250,deadline-performance.now());clearTimeout(clock);wasPlaying=active&&!active.video.paused;if(wasPlaying)active.pause()}
 else{if(wasPlaying&&active)active.play(false);scheduleTour()}
 tourButton.innerHTML=icon(stop?'play':'pauseIcon')+'<span>'+(stop?'Resume':'Pause')+'</span>';
 tourButton.setAttribute('aria-label',(stop?'Resume':'Pause')+' guided tour');
}
$('#tour').onclick=()=>{
 stopTour();step=0;touring=true;$('.player').hidden=false;document.body.classList.add('touring');
 tourButton.innerHTML=icon('pauseIcon')+'<span>Pause</span>';tourButton.setAttribute('aria-label','Pause guided tour');
 runTour();tourButton.focus({preventScroll:true});
};
tourButton.onclick=()=>pauseTour(!paused);
$('#stopTour').onclick=stopTour;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseTour(true)});
for(const [el,rotate] of [[$('.art'),6],[$('#case'),2],...all('.study').map(b=>[b,4]),...all('.showpiece').map(p=>[p,6])]){
 const surface=el.querySelector('.stage,.face.front')||el;
 el.addEventListener('pointermove',e=>{
  if(!wide.matches||reduced.matches||e.pointerType==='touch')return;
  const box=el.getBoundingClientRect();
  surface.style.setProperty('--tx',(1-2*(e.clientY-box.top)/box.height)*rotate+'deg');
  surface.style.setProperty('--ty',(2*(e.clientX-box.left)/box.width-1)*rotate+'deg');
 });
 el.addEventListener('pointerleave',()=>{surface.style.removeProperty('--tx');surface.style.removeProperty('--ty')});
}
all('[data-popup]').forEach(b=>b.onclick=()=>{stopTour();$('#'+b.dataset.popup).showModal()});
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}));
let noticeTimer;
$('#copy').onclick=async()=>{
 stopTour();const a=$('.address a');const notice=$('#notice');
 try{await navigator.clipboard.writeText(a.textContent.trim());notice.textContent='Email address copied'}
 catch{const range=document.createRange();range.selectNodeContents(a);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);notice.textContent='Email selected. Use Copy to save it.'}
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.textContent='',3800);
};

const fares=all('.fares button');
function testFare(btn) {
 fares.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 const value=Number(btn.dataset.fare), inclusive=$('#rule').value==='gte';
 const approval=inclusive ? value>=25000 : value>25000;
 const compare=value===25000?'exactly':value>25000?'above':'below';
 const note=value===25000?(inclusive?' This rule includes the threshold.':' This rule excludes the threshold.'):'';
 $('#testResult').innerHTML='<strong>'+(approval?'Manager approval required':'Book without approval')+'</strong>The fare is '+compare+' ₹25,000.'+note;
}
fares.forEach(b=>b.onclick=()=>testFare(b));
$('#rule').onchange=()=>testFare($('.fares [aria-pressed=true]'));
testFare(fares[1]);
sync();document.body.classList.add('ready');
window.addEventListener('load',schedule);


// One gesture, one destination. Keep native scrolling inside long content and dialogs.
function installPaging(){
 let sum=0,last=-Infinity,spent=false,swipe=null,mouse=null;
 const zoomed=()=>window.visualViewport&&window.visualViewport.scale>1.02;
 const blocked=el=>zoomed()||!!$('dialog[open]')||!!el.closest('dialog,input,textarea,select,[contenteditable="true"],#nav.open');
 function insideLongPage(dir){
  const r=scenes[current].getBoundingClientRect();
  return r.height>innerHeight+3 && (dir>0?r.bottom>innerHeight+3:r.top< -3);
 }
 function stepBy(dir){
  if(target!==null)return;
  stopTour();openMenu(false);
  const dest=current+dir;
  if(dest<0||dest>=scenes.length)return;
  move(dest);
  history.replaceState(history.state,'','#'+scenes[dest].id);
 }
 window.addEventListener('wheel',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||blocked(e.target))return;
  const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
  const amount=(horizontal?e.deltaX:e.deltaY)*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
  if(!amount)return;
  if(!horizontal&&insideLongPage(Math.sign(amount))&&target===null){manual();return}
  if(e.cancelable)e.preventDefault();
  const now=performance.now();
  if(now-last>175){spent=false;sum=0}
  last=now;
  if(spent||target!==null){spent=true;return}
  if(sum*amount<0)sum=0;
  sum+=amount;
  if(Math.abs(sum)>=17){spent=true;stepBy(Math.sign(sum))}
 },{passive:false});
 function trace(t){return {x:t.clientX,y:t.clientY,used:target!==null,native:false}}
 function follow(s,t,e){
  if(!s||s.native)return;
  const dx=s.x-t.clientX,dy=s.y-t.clientY;
  if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
  const vertical=Math.abs(dy)>=Math.abs(dx);
  if(!s.used&&vertical&&insideLongPage(Math.sign(dy))){s.native=true;manual();return}
  if(e.cancelable)e.preventDefault();
  if(s.used)return;
  const d=vertical?dy:dx;
  if(Math.abs(d)>=Math.min(36,(vertical?innerHeight:innerWidth)*.075)){
   s.used=true;stepBy(Math.sign(d));
  }
 }
 document.addEventListener('touchstart',e=>{
  swipe=e.touches.length===1&&!blocked(e.target)?trace(e.touches[0]):null;
 },{passive:true});
 document.addEventListener('touchmove',e=>{
  if(e.touches.length!==1||zoomed()){swipe=null;return}
  follow(swipe,e.touches[0],e);
 },{passive:false});
 document.addEventListener('touchend',e=>{
  if(swipe&&!swipe.used&&!e.touches.length&&e.changedTouches.length)follow(swipe,e.changedTouches[0],e);
  swipe=null;
 },{passive:false});
 document.addEventListener('touchcancel',()=>swipe=null,{passive:true});
 document.addEventListener('pointerdown',e=>{
  mouse=e.pointerType==='mouse'&&e.button===0&&!blocked(e.target)&&!e.target.closest('a,button,p,h1,h2,h3,li,small,.facts')?trace(e):null;
 });
 document.addEventListener('dragstart',e=>{if(mouse&&e.target.matches('main img'))e.preventDefault()});
 document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===1&&mouse&&!window.getSelection()?.toString())follow(mouse,e,e)});
 for(const name of ['pointerup','pointercancel','blur'])window.addEventListener(name,()=>{mouse=null});
 window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||blocked(e.target))return;
  if(e.key===' '&&e.target.closest('button,a'))return;
  const by={ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1,' ':e.shiftKey?-1:1}[e.key];
  if(!by||insideLongPage(by))return;
  e.preventDefault();if(!e.repeat)stepBy(by);
 });
}
installPaging();
