import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const W=1280,H=720,pi=Math.PI,{sin,cos,abs,sqrt,exp}=Math,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>.5-.5*cos(pi*clamp(x));
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(W,H);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
const env=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.035).texture;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);
const g=cv.getContext('2d');
let s,cam,c,tick,segment=-1,caption='',active=0;
const brass=0xda9438,navy=0x103237,teal=0x16867f,red=0xd44a2d,ink=0x101d24,ivory=0xffe7b1,blue=0x477988,wood=0x984727,chrome=0xc1c7bf;
function place(o,x,y,z,p=s){o.position.set(x,y,z);p.add(o);return o}
function group(x=0,y=0,z=0,p=s){return place(new T.Group(),x,y,z,p)}
function mesh(geo,col,x,y,z,p){
 let metal=[brass,chrome].includes(col);
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:metal?.22:.39,metalness:metal?.85:.12}));
 m.receiveShadow=m.castShadow=true;return place(m,x,y,z,p);
}
const box=(x,y,z,w,h,d,k,p,r=.045)=>mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)):new T.BoxGeometry(w,h,d),k,x,y,z,p);
const cyl=(x,y,z,r,h,k,p)=>mesh(new T.CylinderGeometry(r,r,h,48),k,x,y,z,p);
const ball=(x,y,z,r,k,p)=>mesh(new T.SphereGeometry(r,40,24),k,x,y,z,p);
function rod(a,b,r,k,p){let u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),o=cyl(...u.add(v).multiplyScalar(.5).toArray(),r,d.length(),k,p);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function label(str,x,y,z,size=.23,k='#ffe3ab',p=s){
 let el=document.createElement('canvas');el.width=1024;el.height=128;let ctx=el.getContext('2d');ctx.font='bold 86px Consolas';ctx.textAlign='center';ctx.fillStyle=k;ctx.fillText(str,512,94);
 let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;
 let o=new T.Mesh(new T.PlaneGeometry(size*8,size),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}));return place(o,x,y,z,p)
}
function bolt(x,y,z,p){let o=cyl(x,y,z,.063,.04,brass,p);o.rotation.x=pi/2;box(x,y,z+.025,.072,.012,.008,ink,p,0).rotation.z=.6}
function stage(elev=4,dist=14,target=2.05){
 if(s)s.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}if(o.shadow)o.shadow.dispose()});
 s=new T.Scene();s.environment=env;s.environmentIntensity=.56;s.background=new T.Color(ink);
 cam=new T.PerspectiveCamera(31,W/H,.1,90);cam.position.set(0,elev,dist);cam.lookAt(0,target,0);
 let key=place(new T.DirectionalLight(0xffedd0,3.15),-5,10,5);
 key.castShadow=true;Object.assign(key.shadow.camera,{left:-10,right:10,top:9,bottom:-8,near:.5,far:35});key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.00023;key.shadow.normalBias=.012;
 place(new T.DirectionalLight(0xa6ecff,1.9),4,6,-6);
 box(0,-.18,0,34,.35,34,navy);box(0,4,-3,32,13,.25,ink);
 for(let j=-16;j<=16;j++){box(j*.67,4,-2.8,.034,13,.07,navy,s,0);box(j*.67,.006,.1,.012,.006,11,ink,s,0)}
 for(let j of [-1,1]){box(j*5.5,2.8,-2.55,.1,6,.13,brass);box(j*5.32,2.8,-2.53,.036,6,.1,ivory)}
 box(0,.16,-2.62,20,.26,.2,brass);
}
function plinth(x,y,z,w,d,p){box(x,y+.13,z,w,.26,d,ink,p,.09);box(x,y+.26,z,w-.08,.05,d-.06,brass,p);box(x,y+.32,z,w-.12,.09,d-.12,teal,p)}
function marble(){
 stage(5.9,13.2,2.04);const movers=[],targets=[];
 for(let j=0;j<9;j++){
  let x=(j-4)*1.15,y=1.85-.146*j,k=j%3;
  plinth(x,0,0,1.09,1.5);cyl(x,(y+.12)/2,0,.18,y-.38,brass);
  for(let a of [-1,1])cyl(x+a*.34,(y+.12)/2,0,.042,y-.38,chrome);
  const o=group(x,y,0);targets.push(o);
  if(k==2){cyl(0,-.16,0,.52,.29,red,o);cyl(0,-.025,0,.53,.05,ivory,o);cyl(0,-.28,0,.54,.045,brass,o)}
  else {box(0,-.13,0,1.04,.26,1.44,k?wood:brass,o);for(let a of [-1,1])bolt(a*.34,-.12,.728,o)}
  label('0'+(j+1),x,.19,.76,.29);
  for(let dz of [-.38,.38])rod([x-.58,4.25,dz-1],[x+.58,4.25,dz-1],.05,brass);
  for(let h=0;h<3;h++)cyl(x,4.12+h*.135,-1,.42-h*.045,.12,[teal,brass,navy][h]);
  let b=group();ball(0,0,0,.29,[red,teal,chrome][k],b);let ring=mesh(new T.TorusGeometry(.29,.016,8,40),brass,0,0,0,b);ring.rotation.y=pi*.46;movers.push(b)
 }
 for(let a of [-1,1]){cyl(5.55*a,2.27,-1,.11,4.54,brass);ball(5.55*a,4.58,-1,.16,chrome)}
 tick=t=>{movers.forEach((o,j)=>{
   let d=t-1-j*c.step,y0=1.85-.146*j+.29;
   o.visible=d>=-.78&&d<.88;
   o.position.set((j-4)*1.15,y0+(d<0?(4.06-y0)*(1-((d+.78)/.78)**2):3.58*d-7.9*d*d),d<0?d/.78:2.9*d);
   o.rotation.x=5*d;targets[j].position.y=y0-.29-(d>=0?.08*exp(-14*d)*sin(d*40):0);
  });active=Math.max(0,Math.min(8,Math.round((t-1)/c.step)))};
}
function cans(){
 stage(11.8,9.4,.4);plinth(0,0,0,11.8,7.9);
 let os=[];
 for(let j=0;j<3;j++){
  let x=(j-1)*3.35;
  const o=group(x,.38,0);os.push(o);
  cyl(0,.72,0,.91,1.42,navy,o);cyl(0,1.43,0,.95,.12,brass,o);cyl(0,1.53,0,.83,.11,teal,o);cyl(0,1.62,0,.23,.12,brass,o);
  for(let h of [.08,.22,1.2])cyl(0,h,0,.925,.062,brass,o);
  for(let a=0;a<24;a++){let d=pi*a/12;cyl(.907*sin(d),.72,.907*cos(d),.024,.87,teal,o)}
  let ring=mesh(new T.TorusGeometry(1.13,.024,8,64),brass,x,.38,0);ring.rotation.x=pi/2;
  label('0'+(j+1),x,.38,1.73,.42).rotation.x=-pi/2;
 }
 tick=t=>{
  os.forEach((o,j)=>{let u=t-.41-c.order.indexOf(j)*1.6,h=ease(u/.28)*ease((1.34-u)/.28),x=j,z=0;
   c.swaps.forEach((a,k)=>{let v=ease((t-5.25-k*1.09)/1.02);if(v>0&&(x===a||x===a+1)){let d=x===a?1:-1;x+=v*d;z=1.29*sin(pi*v)*d;if(v===1)x=Math.round(x)}});
   o.position.set((x-1)*3.35+.16*h*sin(21*u),.38+h*(.77+.21*cos(21*u)),z);o.rotation.z=.25*h*sin(21*u);
  });caption=t<5.1?'LISTEN':t<5.3+1.09*c.swaps.length?'TRACK':'LEFT    /    MIDDLE    /    RIGHT'
 }
}
function piano(){
 stage(10.8,7.75,.65);plinth(0,0,0,10.5,6.3);
 box(0,.6,0,10.3,.48,6.1,wood);box(0,.9,-1.7,9.8,.16,2.4,ink);
 const keys=[],hammers=[];
 for(let j=0;j<10;j++){
  const x=(j-4.5)*.9;
  let o=group(x,.99,-.48);keys.push(o);box(0,0,1.54,.874,.29,3.06,ivory,o);
  label(['C4','D4','E4','F4','G4','A4','B4','C5','D5','E5'][j],0,.16,2.57,.36,'#322522',o).rotation.x=-pi/2;
  if(![2,6,9].includes(j))box(x+.45,1.25,.34,.48,.39,1.74,ink);
  for(let dx of [-.09,0,.09]){cyl(x+dx,1.09,-2.63,.044,.19,brass);rod([x+dx,1.14,-2.63],[x+dx,1.14,-.64],.014,brass)}
  const a=group(x,1.18,-.84);rod([0,0,0],[0,0,-.91],.055,wood,a);box(0,0,-.92,.42,.19,.3,red,a);hammers.push(a)
 }
 box(0,1.17,-.64,9.12,.17,.13,red);
 for(let a of [-1,1])box(a*4.8,1.03,0,.55,.72,5.9,wood);
 tick=t=>{keys.forEach((o,j)=>{let u=0;c.ns.forEach((k,m)=>{let d=t-1-m*.8;if(j===k)u=Math.max(u,ease((d+.09)/.09)*ease((.47-d)/.14))});
 o.rotation.x=u*.069;o.children[0].material.color.setHex(u>.6?0xffa12c:ivory);hammers[j].rotation.x=.68*(1-u)});
 active=Math.min(11,Math.max(0,Math.round((t-1)/.8)))}
}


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
