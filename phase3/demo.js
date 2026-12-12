// Practice frame numbers, relative to each two-second take. No private test media.
const pairs = [[[49,49],[68,50]],[[57,63],[54,54]],[[72,72],[42,69]]];
const el = id => document.getElementById(id);
const movie = el('movie');
let pair = 0, hits = 0, choice = null, timer = 0;
function pause() {
  cancelAnimationFrame(timer);
  movie.pause();
  el('pause').textContent = 'Resume';
}
function progress() {
  const t = movie.currentTime - pair*4;
  el('clock').textContent = (t < 2 ? 'A' : 'B') + ' · ' + Math.min(4,Math.max(0,t)).toFixed(2) + ' s';
  if (t >= 3.985 || movie.ended) {
    pause();
    el('pause').disabled = true;
    el('play').textContent = 'Replay pair';
    return;
  }
  if (!movie.paused) timer = requestAnimationFrame(progress);
}
async function play(restart) {
  pause();
  if (restart) movie.currentTime = pair*4;
  movie.playbackRate = +el('rate').value;
  try {
    await movie.play();
    el('pause').disabled = false;
    el('pause').textContent = 'Pause';
    el('play').textContent = 'Replay pair';
    progress();
  } catch (error) {
    if (error.name !== 'AbortError') el('message').textContent = 'Playback failed. Try the practice download.';
  }
}
function loadPair() {
  pause();
  choice = null;
  if (movie.readyState) movie.currentTime = pair*4;
  el('pair').textContent = 'Practice ' + (pair+1) + ' / 3';
  el('score').textContent = hits + ' correct';
  el('clock').textContent = 'A · 0.00 s';
  el('play').textContent = 'Play pair';
  el('pause').textContent = 'Pause';
  el('pause').disabled = true;
  el('plot').hidden = true;
  el('next').textContent = pair === 2 ? 'Start over' : 'Next pair →';
  el('next').disabled = true;
  el('message').textContent = 'Listen for the reversal';
  el('why').textContent = 'Choose A or B to reveal the timing of both takes.';
  for (const id of ['chooseA','chooseB']) {
    el(id).disabled = false;
    el(id).setAttribute('aria-pressed','false');
  }
}
function choose(letter) {
  if (choice !== null) return;
  choice = letter;
  const rows = pairs[pair];
  const target = rows.findIndex(([v,a])=>v===a);
  const correct = letter === 'AB'[target];
  hits += Number(correct);
  el('score').textContent = hits + ' correct' + (pair===2 ? ' out of 3' : '');
  const [v,a] = rows[1-target];
  el('message').textContent = (correct ? 'Correct. ' : '') + 'Take ' + 'AB'[target] + ' is synchronized.';
  el('why').textContent = 'In ' + 'AB'[1-target] + ', the click is ' + Math.round(Math.abs(a-v)*1000/60) + ' ms ' + (a<v?'early.':'late.');
  for (const name of ['A','B']) {
    el('choose'+name).disabled = true;
    el('choose'+name).setAttribute('aria-pressed',String(name===letter));
  }
  const plot = el('plot');
  plot.replaceChildren();
  rows.forEach(([contact,click],i)=>{
    const track = document.createElement('div');
    track.className = 'track';
    plot.append('AB'[i]+' · Contact '+Math.round(contact*1000/60)+' ms · Click '+Math.round(click*1000/60)+' ms',track);
    [contact,click].forEach((f,j)=>{
      const mark = document.createElement('span');
      mark.className = j ? 'mark sound' : 'mark';
      mark.style.left = (100*f/120)+'%';
      track.append(mark);
    });
  });
  plot.hidden = false;
  el('next').disabled = false;
}
el('play').onclick = ()=>play(true);
el('pause').onclick = ()=>movie.paused ? play(false) : pause();
el('rate').onchange = ()=>movie.playbackRate=+el('rate').value;
el('chooseA').onclick = ()=>choose('A');
el('chooseB').onclick = ()=>choose('B');
el('reset').onclick = ()=>{hits=pair=0;loadPair()};
el('next').onclick = ()=>{if (pair===2) hits=pair=0; else pair++;loadPair()};
document.addEventListener('visibilitychange',()=>{if (document.hidden && !movie.paused) pause()});
loadPair();
