const $=id=>document.getElementById(id), video=$('film');
const notes=[
 'Separate the attack from its tail. A brass resonance can hang over the next marble. Compare the reference mix after scoring.',
 'Give each sound a short name. Follow one can through every crossing. After scoring, jump to its original shake.',
 'The ten white keys span C4 to E5. The orange key marks depression. The downloadable MIDI uses the intended notes.',
 'Each exhibit lasts four seconds. Inspect the rule named in the question. Some motions are schematic, including the slowed string vibration.',
 'Use one clue from the picture and one from the soundtrack. After scoring, the cutaway follows the same marble with the front plate removed.',
 'The recordings come from four real locations. Use the first half to study the images, then listen through the second half. Each excerpt lasts seven seconds.',
 'Watch the sole against the deck markings, then check the sounds. The corrected animation uses identical framing and stride timing.',
 'The original is the alignment in the source file. Both takes were transcoded. This checks correspondence with the source, without claiming forensic authenticity.'
];
const tags=['Impact timing','Identity tracking','Pitch and onset','Physical reasoning','Hidden geometry','Source matching','Defect detection','Original or altered'];
const pad=n=>String(n).padStart(2,'0');
const clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60));
document.querySelector('.wave').innerHTML=[6,12,20,10,24,14,6].map(n=>'<i style="height:'+n+'px"></i>').join('');
let index=0,ref=false,c,states=films.map(f=>({id:f.id,answers:f.items.map(()=>''),revealed:false}));
const current=()=>states[index];
const score=(f,s)=>f.key.filter((x,j)=>x===s.answers[j]).length;
function source(reset=true){
 const seek=reset?0:video.currentTime;
 video.pause();video.poster='show/'+c.file.replace('.mp4','.jpg');video.src='show/'+(ref?c.ref:c.file);
 $('download').href=video.src;$('reference').textContent=ref?'Back to challenge':c.id===5?'Show cutaway':'Play reference';
 video.onloadedmetadata=()=>{video.playbackRate=Number($('rate').value);if(!reset){video.currentTime=seek>=video.duration-.1?0:seek;video.play().catch(()=>{})}};
}
function nav(){
 $('progress').textContent=states.filter(s=>s.revealed).length+' / 8 scored';
 $('meter').innerHTML=states.map(s=>'<span class="'+(s.revealed?'done':'')+'"></span>').join('');
 $('list').innerHTML=films.map((f,i)=>'<button aria-current="'+(i===index)+'" class="track '+(states[i].revealed?'done':'')+'"><span class="num">'+pad(i+1)+'</span><img alt="" src="show/'+pad(i+1)+'.jpg"><span><strong>'+f.title+'</strong><small>'+clock(f.duration)+' &nbsp; / &nbsp; '+tags[i]+'</small></span></button>').join('');
 [...$('list').children].forEach((b,i)=>b.onclick=()=>openFilm(i,true))
}
function jump(t,play=true){video.currentTime=Math.max(0,Math.min(video.duration||c.duration,t));if(play)video.play().catch(()=>{});else video.pause()}
function sheet(){
 let {answers,revealed}=current();
 $('grade').disabled=revealed;$('grade').hidden=revealed;$('reference').hidden=!revealed||!c.ref;
 $('midi').hidden=!revealed||c.id!==3;
 $('status').textContent=revealed?score(c,current())+' / '+c.items.length+' correct. Select an item to replay the evidence.':'';
 $('items').replaceChildren();
 c.items.forEach((x,j)=>{
  const row=document.createElement('div');row.className='item';
  const b=document.createElement('button'),sel=document.createElement('select'),p=document.createElement('p');
  const time=c.id===6&&!revealed?j*7:c.id===2&&!revealed?11.8:c.times[j];
  b.innerHTML=x+'<small>'+clock(time)+' · replay</small>';
  b.onclick=()=>jump(Math.max(0,time-([1,3,5,2].includes(c.id)?.53:0)));
  sel.setAttribute('aria-label','Answer for '+x);
  sel.add(new Option('Choose…',''));[...c.choices,'unknown'].forEach(v=>sel.add(new Option(v,v)));sel.value=answers[j];
  sel.disabled=revealed;sel.onchange=()=>{answers[j]=sel.value};
  if(revealed)p.innerHTML='<strong class="'+(c.key[j]===answers[j]?'':'miss')+'">'+c.key[j]+'</strong> &nbsp; '+c.why[j];
  row.append(b,sel,p);$('items').append(row)
 });
 if(c.id===6&&!revealed){let bar=document.createElement('div');bar.className='buttons';bar.style.marginTop='15px';for(let j=0;j<4;j++){let b=document.createElement('button');b.textContent='Track '+(j+1);b.onclick=()=>jump(28+7*j);bar.append(b)}$('items').append(bar)}
 modelPanel();nav();
}
function openFilm(i,scroll){
 index=i;c=films[i];ref=false;source();
 $('title').textContent=c.title;$('tag').textContent=pad(i+1)+'    /    '+tags[i];$('tag').className='gold';
 $('question').textContent=c.question;$('note').textContent=notes[i];
 $('next').textContent=i===7?'Return to first film':'Next experiment';
 history.replaceState(null,'','#film-'+(i+1));
 sheet();if(scroll)video.scrollIntoView({block:'start'});
}
$('grade').onclick=()=>{current().revealed=true;sheet()};
$('clear').onclick=()=>{delete current().model;delete current().reply;current().answers.fill('');current().revealed=false;if(ref){ref=false;source()}sheet()};
$('reference').onclick=()=>{ref=!ref;source(false)};
$('next').onclick=()=>openFilm((index+1)%8,true);
$('rate').onchange=()=>video.playbackRate=Number($('rate').value);
$('back').onclick=()=>jump(video.currentTime-1/30,false);
$('ahead').onclick=()=>jump(video.currentTime+1/30,false);
video.ontimeupdate=()=>$('stamp').textContent=video.currentTime.toFixed(2)+' s';
$('export').onclick=()=>{
 const a=document.createElement('a');a.download='my-public-results.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(states.map(({reply,...s},i)=>({...s,title:films[i].title,hits:s.revealed?score(films[i],s):null,modelHits:s.revealed&&s.model?score(films[i],{answers:s.model}):null})),null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
};
function startPlayer(){openFilm(Number(location.hash.match(/^#film-([1-8])$/)?.[1]||1)-1,false)}
