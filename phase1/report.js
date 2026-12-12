'use strict';
const get = id => document.getElementById(id);
const {films,cradle} = phaseOne;
const movie = get('movie');
const ctx = get('wave').getContext('2d');
const gold = '#ffc679', mint = '#88ddc3';

function draw() {
  const seconds = movie.currentTime;
  const x = time => (time - cradle.start) * 320;
  get('time').textContent = (cradle.start + seconds).toFixed(2) + ' s';
  ctx.clearRect(0,0,1280,180);
  ctx.fillStyle = '#354648';
  for (let i=0;i<4;i++) ctx.fillRect(i*320,0,2,180);
  ctx.fillStyle = '#65817f';
  ctx.fillRect(0,89,1280,2);
  ctx.fillStyle = gold;
  cradle.peakPercentPer5ms.forEach((peak,i) => ctx.fillRect(i*1.6,90-peak*.78,1.7,peak*1.56));
  cradle.clicks.forEach(t => {
    ctx.beginPath();ctx.arc(x(t),13,7,0,2*Math.PI);ctx.fill();
  });
  ctx.fillStyle = mint;
  cradle.transfers.forEach(t => ctx.fillRect(x(t)-2,9,4,162));
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.min(1276,seconds*320),0,4,180);
}
function animate() {
  draw();
  if (!movie.paused && !movie.ended) requestAnimationFrame(animate);
}
function replay(rate) {
  movie.currentTime = 0;
  movie.playbackRate = rate;
  movie.play().catch(err => {if(err.name!=='AbortError') get('time').textContent='Use video controls'});
}
movie.addEventListener('play',animate);
movie.addEventListener('seeked',draw);
movie.addEventListener('pause',draw);
get('slow').onclick=()=>replay(.25);
get('normal').onclick=()=>replay(1);
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{
  movie.pause();movie.currentTime=Number(b.dataset.t)-cradle.start;
});
draw();

function add(parent,tag,text='') {
  const node=document.createElement(tag);
  node.textContent=text;
  parent.append(node);
  return node;
}
const correct = d => d.answer===d.expected;
const panel = document.querySelector('.panel');
const expand = get('expand');
const hashFilm=()=>Number(location.hash.match(/^#film-([1-8])$/)?.[1])||4;
function selectFilm(id,scroll) {
  const f=films[id-1];
  [...get('films').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(id===i+1)));
  get('filmName').textContent=f.title;
  get('practice').href='index.html#film-'+id;
  get('practice').textContent=f.identicalToPractice?'Play this same film ↗':'Try the practice variant ↗';
  get('task').textContent=f.question;
  const together=f.reads.filter(r=>r.audio&&r.frames).length;
  const audio=f.reads.filter(r=>r.audio&&!r.frames).length;
  const frames=f.reads.filter(r=>!r.audio&&r.frames).length;
  get('reads').textContent=f.reads.length+' video read'+(f.reads.length===1?'':'s')+'   ·   '+together+' combined   ·   '+audio+' audio only   ·   '+frames+' frames only';
  get('decisions').replaceChildren();
  f.decisions.forEach(d=>{
    const item=add(get('decisions'),'details');
    item.className=correct(d)?'item':'item miss';
    const line=add(item,'summary');
    [d.item,d.answer,d.expected,correct(d)?'Hit':'Miss'].forEach(v=>add(line,'span',v));
    const response=add(item,'p');
    add(response,'b','Astra  ·  ');response.append(d.evidence);
    const note=add(item,'p');
    add(note,'b','Builder  ·  ');note.append(d.note);
    item.open=!correct(d);
    item.ontoggle=syncExpand;
  });
  syncExpand();
  if(scroll) panel.scrollIntoView({block:'start'});
}
function syncExpand() {
  expand.textContent=document.querySelector('.item:not([open])')?'Expand all explanations':'Collapse all explanations';
}
expand.onclick=()=>{
  const open=!!document.querySelector('.item:not([open])');
  document.querySelectorAll('.item').forEach(item=>item.open=open);
  syncExpand();
};
films.forEach(f=>{
  const button=add(get('films'),'button');
  add(button,'span',String(f.number).padStart(2,'0'));
  add(button,'span',f.title).className='name';
  add(button,'b',f.decisions.filter(correct).length+' / '+f.decisions.length);
  button.onclick=()=>{
    history.replaceState(null,'','#film-'+f.number);
    selectFilm(f.number,true);
  };
});
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#film-'))selectFilm(hashFilm(),true)});
document.querySelectorAll('.cases a').forEach(a=>a.onclick=e=>{
  e.preventDefault();history.replaceState(null,'',a.hash);selectFilm(hashFilm(),true)
});
selectFilm(hashFilm(),location.hash.startsWith('#film-'));
get('download').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(phaseOne,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='sound-and-motion-phase-1.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
};
