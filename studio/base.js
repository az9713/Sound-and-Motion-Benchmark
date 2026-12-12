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
