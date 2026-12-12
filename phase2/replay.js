$('download').onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(phaseTwo,null,2)],{type:'application/json'}));
 const link=document.createElement('a');link.href=url;link.download='phase-2-results.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
};
const video=$('movie'),clips={12:'press',20:'cradle',32:'metronome'};
let start=32;
const buttons=[...document.querySelectorAll('[data-at]')];
function mark(){for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.at===start))}
mark();
$('speed').onchange=()=>video.defaultPlaybackRate=video.playbackRate=+$('speed').value;
video.onloadedmetadata=$('speed').onchange;$('speed').onchange();
for(const b of buttons)b.onclick=()=>{
 start=+b.dataset.at;mark();video.src='phase2/'+clips[start]+'.mp4';video.playbackRate=+$('speed').value;video.play().catch(e=>{if(e.name!=='AbortError')$('clock').textContent='Press play to start the clip.'});
};
video.ontimeupdate=()=>{$('clock').textContent=(start+video.currentTime).toFixed(2)+' s in the original film'};
