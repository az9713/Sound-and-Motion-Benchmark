// Only the public question, labels and item order enter the prompt.
function promptFor(f){
 return [
  'Use native video and audio understanding to inspect this attached film. Use no external search, shell, scripts, metadata inspection or access to the project. If sound or picture is unavailable, say so and stop.',
  f.question,
  'Items in order: '+JSON.stringify(f.items),
  'Allowed answers: '+JSON.stringify([...f.choices,'unknown']),
  'Give one exact label per item, in order. Use unknown for unresolved items. Describe the visible and audible evidence separately, with approximate timestamps. Note any inference that depends on only one sense.',
  'Return only valid JSON, without markdown. Use the keys "answers" and "evidence", each an array of '+f.items.length+' strings.'
 ].join('\n\n')
}
function modelPanel(){
 const s=current();
 $('prompt').value=promptFor(c);
 $('sample').href='show/'+c.file;
 $('sample').download='challenge-'+pad(c.id)+'.mp4';
 $('copy').textContent='Copy prompt';
 $('reply').value=s.reply||'';
 $('modelStatus').textContent=s.model?'Saved '+s.model.length+' model answers.':'';
 $('modelStatus').className='';
 $('import').disabled=s.revealed;
 $('reply').disabled=s.revealed;
 $('replyBox').hidden=s.revealed;
 $('try').hidden=s.revealed;
 $('comparison').replaceChildren();
 if(!s.revealed || !s.model)return;
 const summary=document.createElement('p');
 const hits=score(c,{answers:s.model});
 summary.className='feedback';
 summary.textContent='Imported model response  ·  '+hits+' / '+c.items.length+' correct';
 const t=document.createElement('table');
 const header=t.insertRow();
 for(const h of ['Item','You','Model','Key']){
   const cell=document.createElement('th');cell.textContent=h;header.append(cell)
 }
 c.items.forEach((name,j)=>{
   const row=t.insertRow();
   [name,s.answers[j]||'—',s.model[j],c.key[j]].forEach((v,k)=>{
     const cell=row.insertCell();cell.textContent=v;
     if(k===1||k===2)cell.className=v===c.key[j]?'hit':'miss'
   })
 });
 $('comparison').append(summary,t);
}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(promptFor(c));$('copy').textContent='Prompt copied'}
 catch{$('preview').open=true;$('prompt').select();$('copy').textContent='Copy selected text'}
};
$('reply').oninput=()=>{current().reply=$('reply').value;delete current().model;$('modelStatus').textContent=''};
$('import').onclick=()=>{
 try{
   const x=JSON.parse($('reply').value.trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim());
   if(!Array.isArray(x.answers)||x.answers.length!==c.items.length||!x.answers.every(a=>[...c.choices,'unknown'].includes(a)))throw Error();
   current().model=x.answers.slice();
   current().reply=$('reply').value;
   $('modelStatus').className='';
   $('modelStatus').textContent='Saved '+x.answers.length+' answers. Select Score & reveal to compare.'
 }catch{
   $('modelStatus').className='error';
   $('modelStatus').textContent='Check the JSON. Expected an answers array with '+c.items.length+' exact labels from the prompt.'
 }
};
