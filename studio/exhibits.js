function maze(){
 stage(3,14,2.2);
 const sign=c.route[0]==='L'?-1:1;
 plinth(0,0,0,10.8,2.5);box(0,2.6,-.64,7.28,3.8,.35,ink);
 for(let a of [-1,1]){cyl(3.52*a,2.59,0,.095,4.2,brass);rod([a*3.38,.87,.16],[a*5,.51,.16],.065,brass)}
 let path=[[0,5.43,0],[0,4.25,0],[-1.8,3.24,0],[1.8,2.04,0],[3.49*sign,1.14,0],[5*sign,.81,0]];
 let times=[.4,1,2.4,4,5.6,6.55];
 for(let j of [2,3]){
  let [x,y]=path[j];box(x,y-.3,0,.92,.25,.85,c.route[j-1]==='B'?brass:wood);label(c.route[j-1],x,y-.32,.46,.29);
 }
 for(let j=1;j<5;j++){
  let a=path[j],b=path[j+1];for(let z of [-.23,.23])rod([a[0],a[1]-.2,z],[b[0],b[1]-.2,z],.04,chrome)
 }
 if(!c.clean){
   box(0,2.67,.6,7.12,3.79,.22,navy);
   for(let x of [-3.32,3.32])for(let y of [1,4.3])bolt(x,y,.725);
   c.routes.forEach((r,j)=>{let x=(j%2-.5)*3.1,y=3.46-Math.floor(j/2)*1.57;
   box(x,y,.76,2.84,1.36,.14,ink);label('ABCD'[j]+'    '+(r[0]==='L'?'LEFT':'RIGHT'),x,y+.29,.85,.34);
   for(let m=0;m<2;m++){let u=x-.57+m*1.14;box(u,y-.23,.88,.86,.47,.1,r[1+m]==='B'?brass:wood);label(r[1+m],u,y-.23,.94,.37)}
   })
 }
 const b=ball(0,0,0,.205,red);
 tick=t=>{let k=0;while(k<4&&t>times[k+1])k++;let u=clamp((t-times[k])/(times[k+1]-times[k]));
 b.position.lerpVectors(new T.Vector3(...path[k]),new T.Vector3(...path[k+1]),k===0?u*u:u);b.rotation.x=t*4;
 caption=c.clean?'CUTAWAY':'W   WOOD      /      B   BRASS'}
}
function robot(j){
 stage(3.2,12,1.9);let f=c.faults[j];plinth(0,0,0,11,2.8);
 for(let k=-22;k<=22;k++)box(k*.24,.372,0,.025,.01,2.4,k%4?navy:brass,s,0);
 const body=group();
 box(0,.65,0,1,1.05,.95,red,body,.18);box(.07,.69,.46,.74,.55,.13,ivory,body);
 for(let k=-1;k<=1;k++)box(k*.16,.69,.535,.08,.31,.04,ink,body);
 cyl(0,1.26,0,.17,.33,brass,body);
 const head=group(.07,1.69+(f==='detached head'?.55:0),0,body);
 box(0,0,0,1.15,.78,1.04,ivory,head,.22);box(.32,.03,.06,.62,.43,1.05,ink,head,.13);
 ball(.42,.04,.575,.092,teal,head);rod([-.27,.3,0],[-.36,.64,0],.024,brass,head);ball(-.36,.64,0,.082,red,head);
 const legs=[];
 for(let a of [-1,1]){
 let z=a*.29;ball(0,0,z,.21,brass,body);let foot=group();box(.08,.09,0,.66,.18,.39,ink,foot,.07);box(.06,.21,0,.51,.18,.38,red,foot,.07);
 let upper=cyl(0,0,z,.118,.78,ivory),lower=cyl(0,0,z,.097,.78,chrome),knee=ball(0,0,z,.165,brass);
 let arm=group(0,.98,a*.59,body);ball(0,0,0,.19,brass,arm);cyl(0,-.37,0,.113,.67,navy,arm);ball(0,-.77,0,.18,brass,arm);
 legs.push({a,foot,upper,lower,knee,arm,z})
 }
 return t=>{
 let phase=(t-.3)/.68,x=(phase-1.7)*1.26,y=.37+(f==='hover'?.43:f==='floor clipping'?-.24:0);
 body.position.set(x,y+1.55-.055*cos(2*pi*phase),0);
 for(let {a,foot,upper,lower,knee,arm,z} of legs){
 let u=phase-(a>0?0:1),q=u-2*Math.floor(u/2),lift=Math.max(0,q-1);
 let fx=x+(.5-q+2*ease(lift))*1.26+(f==='sliding'?.48*sin(q*pi):0),fy=y+.39*sin(pi*lift);
 foot.position.set(fx,fy,z);arm.rotation.z=-.7*a*cos(phase*pi);
 let A=new T.Vector3(x,body.position.y,z),B=new T.Vector3(fx,fy+.24,z),D=B.clone().sub(A),len=D.length(),h=sqrt(Math.max(0,.78**2-len**2/4));
 let K=A.clone().lerp(B,.5).addScaledVector(new T.Vector3(-D.y,D.x,0),h/len);knee.position.copy(K);
 for(let [o,p,b] of [[upper,A,K],[lower,K,B]]){o.position.copy(p).lerp(b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(p).normalize());o.scale.y=p.distanceTo(b)/.78}
 }}
}
function museum(j){
 stage(3.4,12.2,2);plinth(0,0,0,10,2.25);let fail=c.bad.includes(j);
 if(j===0){let o=ball(0,0,0,.35,red),ts=fail?[0,.82,2.64,4.22]:[0,.82,2.14,3.2,4.05];
 return t=>{let m=ts.findIndex(x=>x>t);o.position.set(t*2-4,.72+4.8*(t-ts[m-1])*(ts[m]-t)+(m===1?4.8*.82*(.82-t):0),0)}}
 if(j===1||j===8){
 let y=j===1?4.37:.52,a=group(0,y,0),d=j===1?-1:1;
 cyl(0,2.35,-.55,.11,4,brass);rod([0,y,-.55],[0,y,0],.13,brass);cyl(0,d*1.64,0,.06,3.28,brass,a);ball(0,d*3.28,0,.35,red,a);ball(0,0,0,.17,chrome,a);
 return t=>a.rotation.z=(j===1?.32:.72)*cos(pi*(j===1?((Math.min(t,2.2)-.55)/1.1+Math.max(0,t-2.2)/(.6*fail+1.1*!fail)):(t-.6)/.8))}
 if(j===2){
  let segments=[];for(let u of [-4,4]){box(u,1.28,0,.4,2,.58,wood);ball(u,2.24,0,.21,brass)}
  for(let k=0;k<60;k++)segments.push(rod([0,0,0],[.14,0,0],.037,ivory));
  return t=>{let u=t-(t>=2.3?2.3:.5);segments.forEach((o,k)=>o.position.set(k*8/60-3.94,2.24+(u>=0?.57*exp(-2*u)*sin(34*u)*sin(pi*k/60):0),0))}
 }
 if(j===3){
  let o=group();box(0,-.17,0,2.5,.34,1.36,brass,o);cyl(0,1.28,0,.76,2.6,red,o);cyl(0,3.37,0,.34,2.1,chrome,o);
  for(let a of [-1,1])cyl(2*a,2.42,0,.145,4.1,brass);box(0,4.38,0,4.8,.41,.7,teal);box(0,.61,0,3,.48,1.42,wood);
  return t=>o.position.y=1.19+1.75*ease(Math.min(abs(t-1),abs(t-2.6))/.62)
 }
 if(j===4){
  let os=[];for(let m=0;m<9;m++){let o=group((m-4)*.93,.38,0);box(-.11,.98,0,.22,1.96,.93,m%2?ivory:red,o);for(let k=0;k<3;k++)ball(-.112,.48+.5*k,.47,.054,ink,o);os.push(o)}
  return t=>os.forEach((o,m)=>o.rotation.z=fail&&m===4?0:-Math.min(fail&&m===3?.37:m===8?1.55:1.34,1.3*Math.max(0,t-.72-m*.29+.29)))
 }
 if(j===5){
  let os=[];for(let m=-2;m<=2;m++){let o=group(m*.8,4.44,0);for(let a of [-1,1])rod([0,0,a*.51],[0,-2.85,0],.021,ivory,o);ball(0,-2.85,0,.4,chrome,o);os.push(o)}
  for(let a of [-1,1])rod([-3.8,4.44,a*.51],[3.8,4.44,a*.51],.09,brass);
  return t=>{let u=sin(pi*(t-.85));os[0].rotation.z=Math.min(u,0)*.84;os[4].rotation.z=Math.max(u,0)*.84}
 }
 if(j===6){
 let o=box(0,0,0,1.2,.77,1,red),coils=[];box(0,4.58,0,5,.22,1,brass);
 for(let k=0;k<17;k++){let m=mesh(new T.TorusGeometry(.36,.047,8,36),chrome,0,0,0);m.rotation.x=pi/2;coils.push(m)}
 return t=>{let y=2.3+(fail?.2+.27*t:1.21*exp(-.51*t))*cos(7.5*t);o.position.y=y;coils.forEach((m,k)=>m.position.y=4.46-(4.46-y-.31)*k/16)}
 }
 if(j===7){
 let os=[];for(let m=0;m<3;m++){let x=(m-1)*2.36;box(x,.94,0,1.55,1.14,1.25,wood);box(x,1.6,0,1.83,.18,1.38,brass);os.push(ball(x,0,0,.33,red))}
 return t=>os.forEach((o,m)=>o.position.y=2.02+2.2*ease(abs(t-.85-m)/.66))
 }
 const o=group();box(0,.93,0,2.12,1.03,1.1,teal,o);cyl(.61,1.72,0,.23,.65,brass,o);box(-.62,1.81,0,.91,.93,1.16,red,o);box(-.62,1.87,.59,.58,.52,.05,ink,o);
 let wheels=[];for(let x of [-.72,0,.72]){let w=group(x,.715,.58,o);rod([0,0,0],[0,0,.17],.35,ink,w);box(0,0,.19,.57,.081,.06,brass,w);wheels.push(w)}
 return t=>{o.position.x=2.95*(t-2);wheels.forEach(w=>w.rotation.z=-2.95*t/.35)}
}
window.loadCase=data=>{c=data;segment=-1;caption='';active=0;tick=()=>{};if(c.id!==4&&c.id!==7)({1:marble,2:cans,3:piano,5:maze})[c.id]()};
window.frame=(t,encode=true)=>{
 let part=c.id===4?4:c.id===7?3:0;
 if(part){let j=Math.floor(t/part);if(segment!==j){segment=j;tick=(c.id===4?museum:robot)(j)}caption=c.id===4?String(j+1).padStart(2,'0')+'    /    '+c.labels[j].toUpperCase():'TAKE   '+(j+1)+'    /    7'}
 tick(part?t%part:t);renderer.render(s,cam);g.drawImage(renderer.domElement,0,0);
 if(c.id===1||c.id===3)caption=(c.id===1?'LANDING    ':'KEY    ')+String(active+1).padStart(2,'0')+'    /    '+c.ns.length;
 g.font='bold 23px Consolas';g.fillStyle='#0c191cee';g.fillRect(28,24,g.measureText(caption).width+42,47);g.fillStyle='#ffdb9d';g.fillText(caption,48,55);
 g.fillStyle='#efab60';g.fillRect(0,H-5,W*t/c.duration,5);
 if(!encode)return;
 return cv.toDataURL('image/jpeg',.94).split(',')[1]
}
