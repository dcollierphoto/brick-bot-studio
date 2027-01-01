
/* ---------- stage ---------- */
const canvas=$('c'),R3=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
R3.toneMapping=THREE.NeutralToneMapping;R3.toneMappingExposure=1.05;R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;R3.setClearColor(0,0);
const env=(()=>{const s=new THREE.Scene(),b=(c,i,w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);s.add(m)};b('#9fc4dd',.55,40,24,40,0,6,0);b('#ffffff',7,12,.2,8,4,15,2);b('#ffffff',4,.2,8,12,-17,7,4);b('#fff1d0',3,10,6,.2,8,7,17);b('#7fa46a',.5,38,.2,38,0,-5,0);const g=new THREE.PMREMGenerator(R3),t=g.fromScene(s,.03).texture;return t})();
function light(scene,size){scene.environment=env;scene.environmentIntensity=.75;const h=new THREE.HemisphereLight('#ffffff','#8fb56a',.7),d=new THREE.DirectionalLight('#fff4dd',2.3);d.position.set(-14,30,20);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.bias=-.0004;d.shadow.normalBias=.03;const c=d.shadow.camera;c.left=c.bottom=-size;c.right=c.top=size;c.near=1;c.far=110;scene.add(h,d,d.target);return d}
/* small extras painted by the graphics chip itself, so they cost almost nothing:
   soft brick edges and seams, a bright rim on robots, shade near the ground, dancing light under water */
const UT={value:0},UW={value:0},UG={value:0};
function rich(m,o={}){m.onBeforeCompile=s=>{s.uniforms.uT=UT;s.uniforms.uW=UW;s.uniforms.uG=UG;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;varying vec3 vWn;'+(o.brick?'attribute vec3 bh;varying vec3 vBp;varying vec3 vBh;':'')).replace('#include <begin_vertex>',`#include <begin_vertex>
 vec4 rp=vec4(position,1.);vec3 rn=normal;
 #ifdef USE_INSTANCING
 rp=instanceMatrix*rp;
 #endif
 vWp=(modelMatrix*rp).xyz;vWn=mat3(modelMatrix)*rn;`+(o.brick?'vBp=position-vec3(0.,bh.y,0.);vBh=bh;':''));
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vWp;varying vec3 vWn;uniform float uT;uniform float uW;uniform float uG;
 float cau(vec2 p){float a=0.;for(int i=0;i<3;i++){p+=vec2(sin(p.y*.9+uT*.9),cos(p.x*.8+uT*.7))*.8;a+=abs(sin(p.x*.55+uT*.3)*cos(p.y*.6-uT*.4));}return pow(clamp(1.25-a*.62,0.,1.),4.);}`+(o.brick?'varying vec3 vBp;varying vec3 vBh;':''))
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(o.brick?`{float fd=1.-smoothstep(45.,110.,length(vViewPosition));vec3 e=smoothstep(vBh-.1,vBh,abs(vBp))*sign(vBp);vec3 fn=abs(vWn);vec3 q=e*(1.-fn);normal=normalize((viewMatrix*vec4(normalize(vWn+q*.75*fd),0.)).xyz);vec3 g=smoothstep(vBh-.045,vBh-.01,abs(vBp))*(1.-fn);diffuseColor.rgb*=1.-.42*fd*max(g.x,max(g.y,g.z));}`:''))
 .replace('#include <opaque_fragment>',`{float up=clamp(vWn.y,0.,1.);outgoingLight*=mix(1.,mix(.62,1.,smoothstep(0.,11.,vWp.y)),uG*(1.-up));
 if(uW>0.){outgoingLight+=diffuseColor.rgb*vec3(.55,.95,1.)*cau(vWp.xz*.55+vWp.y*.25)*uW*(.25+.75*up);}
 ${o.rim?'float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=(diffuseColor.rgb*.6+.12)*rm*(.35+.65*clamp(normal.y,0.,1.));':''}}
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'rich'+JSON.stringify(o);return m}
/* moving water with little sun glints */
function water(c,o={}){const m=std(c,{roughness:.16,metalness:.1,...o});m.onBeforeCompile=s=>{s.uniforms.uT=UT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform float uT;').replace('#include <normal_fragment_maps>',`{vec2 p=vWp.xz;float f=1.-smoothstep(60.,230.,length(vViewPosition));vec2 w=vec2(cos(p.x*.31+p.y*.17+uT*1.1)+cos(p.x*.83-p.y*.5+uT*1.7)*.6,cos(p.y*.37-p.x*.2+uT*.9)+cos(p.y*.9+p.x*.43-uT*1.5)*.6)*.09*(.25+.75*f);normal=normalize((viewMatrix*vec4(w.x,1.,w.y,0.)).xyz);diffuseColor.rgb*=1.+(w.x+w.y)*1.3;}`)};m.customProgramCacheKey=()=>'water';return m}
/* the sky: colour, a glowing sun and slow soft clouds, drawn last so hidden sky costs nothing */
function sky(scene,lo=[.62,.87,.98],hi=[.13,.55,.88],cl=.8,sun=[-.45,.42,.62]){const g=new THREE.SphereGeometry(330,24,16),m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:V(...lo)},b:{value:V(...hi)},c:{value:cl},s:{value:V(...sun).normalize()},k:{value:V(1,.93,.72)},uT:UT},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 a,b,s,k;uniform float c,uT;varying vec3 p;
 float h2(vec2 v){v=fract(v*vec2(.1031,.1030));v+=dot(v,v.yx+33.33);return fract((v.x+v.y)*v.x*7.);}
 float n2(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(p);float h=clamp(d.y*1.5+.12,0.,1.);vec3 o=mix(a,b,h);float q=max(dot(d,s),0.);o+=k*(pow(q,900.)*2.+pow(q,28.)*.28+pow(q,5.)*.1);
 if(c>0.&&d.y>.02){vec2 v=d.xz/(d.y+.12)*2.2+uT*.012;float f=n2(v)*.55+n2(v*2.1+3.)*.3+n2(v*4.3)*.15;float t=smoothstep(.5,.74,f)*smoothstep(.02,.22,d.y)*c;o=mix(o,mix(a*.86+.1,k*.25+vec3(.78),smoothstep(.5,.85,f)),t);}
 gl_FragColor=vec4(o,1.);}`});const s=new THREE.Mesh(g,m);s.frustumCulled=false;s.renderOrder=9;scene.add(s);return s}
const studG=n=>{const a=new THREE.CylinderGeometry(.3,.3,.2,n,1,true).toNonIndexed(),b=new THREE.CircleGeometry(.3,n).rotateX(-Math.PI/2).translate(0,.1,0).toNonIndexed(),g=new THREE.BufferGeometry;for(const k of['position','normal']){const p=a.attributes[k].array,q=b.attributes[k].array,r=new Float32Array(p.length+q.length);r.set(p);r.set(q,p.length);g.setAttribute(k,new THREE.BufferAttribute(r,3))}return g},studGeo=studG(9);
function plate(scene,w,d,c,y=0){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.4,d),rich(std(c,{roughness:.36})));b.position.y=y-.2;b.receiveShadow=true;scene.add(b);const im=new THREE.InstancedMesh(studGeo,b.material,w*d),m=new THREE.Matrix4();let i=0;for(let x=0;x<w;x++)for(let z=0;z<d;z++)im.setMatrixAt(i++,m.makeTranslation(x-w/2+.5,y+.1,z-d/2+.5));im.receiveShadow=true;scene.add(im);return im}
const cam=new THREE.PerspectiveCamera(38,1,.3,700);
let W=1,H=1;
function size(){W=document.documentElement.clientWidth||innerWidth;H=document.documentElement.clientHeight||innerHeight;R3.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R3.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
/* the page itself must never zoom. If it somehow is zoomed, pinching is allowed again so you can always get back */
{const VV=window.visualViewport,zoomed=()=>!!VV&&VV.scale>1.02,stop=e=>{if(!zoomed()&&e.cancelable)e.preventDefault()},hard={passive:false};
 for(const t of['gesturestart','gesturechange'])document.addEventListener(t,stop,hard);
 document.addEventListener('touchmove',e=>{if(e.touches.length>1)stop(e)},hard);document.addEventListener('dblclick',stop,hard);
 addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},hard);
 const look=()=>{const z=zoomed();document.documentElement.classList.toggle('zoomed',z);if(z){const m=document.querySelector('meta[name=viewport]'),c=m.content;m.content=c+',minimum-scale=1';setTimeout(()=>m.content=c,60)}};
 VV?.addEventListener('resize',look);look();
 addEventListener('orientationchange',()=>{for(const t of[150,500,1000])setTimeout(size,t)});
 document.addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);size()},120))}

/* pictures of parts and robots, taken with the same renderer */
const shotScene=new THREE.Scene();light(shotScene,20);const shotCam=new THREE.PerspectiveCamera(26,1,.1,200),tmpC=document.createElement('canvas');
function shots(list,w=200,h=170){const pr=R3.getPixelRatio(),out=[];R3.setPixelRatio(1);R3.setSize(w,h,false);shotCam.aspect=w/h;shotCam.updateProjectionMatrix();tmpC.width=w;tmpC.height=h;const q=tmpC.getContext('2d');
 for(const o of list){shotScene.add(o);const b=new THREE.Box3().setFromObject(o),c=b.getCenter(V()),r=b.getSize(V()).length()/2;const k=r/Math.sin(13*Math.PI/180)*.98/Math.min(1,w/h);shotCam.position.copy(c).add(V(.62,.45,1).normalize().multiplyScalar(k));shotCam.lookAt(c);R3.render(shotScene,shotCam);q.clearRect(0,0,w,h);q.drawImage(canvas,0,0);out.push(tmpC.toDataURL('image/png'));shotScene.remove(o)}
 R3.setPixelRatio(pr);R3.setSize(W,H,false);return out}
const PIC=new Map;
function botPic(b){const k=JSON.stringify(b.parts);if(!PIC.has(k)){if(!b.parts.length)return '';const R=rig(solid(b.parts)),g=R.root;rests(R);PIC.set(k,shots([g],300,300)[0])}return PIC.get(k)}

/* ---------- sound: little plastic clicks and pops ---------- */
let AC,quiet=false;try{quiet=localStorage.bb_quiet=='1'}catch{}
function wakeSound(){try{AC??=new(window.AudioContext||webkitAudioContext)();if(AC.state=='suspended')AC.resume()}catch{}}
addEventListener('pointerdown',wakeSound,true);
function snd(k){if(quiet||!AC)return;const t=AC.currentTime,tone=(f,f2,d,v,ty='triangle',at=0)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(f2,t+at+d);g.gain.setValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(g).connect(AC.destination);o.start(t+at);o.stop(t+at+d)},
 noise=(d,v,f)=>{const b=AC.createBuffer(1,AC.sampleRate*d|0,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**2;const s=AC.createBufferSource(),g=AC.createGain(),q=AC.createBiquadFilter();q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(q).connect(g).connect(AC.destination);s.start()};
 ({snap(){noise(.04,.5,5000);tone(900,500,.05,.12)},off(){noise(.05,.3,2500);tone(420,240,.07,.1)},no(){tone(190,140,.12,.12)},shot(){tone(980,190,.13,.1,'square');tone(320,90,.1,.12,'sawtooth');noise(.07,.28,4200)},boom(){noise(.45,.7,900);tone(120,40,.4,.3)},hit(){noise(.09,.4,3000)},whoosh(){noise(.18,.25,1400)},rocket(){noise(.38,.5,1600);tone(150,48,.28,.28)},gold(){tone(880,880,.09,.14);tone(1320,1320,.16,.14,'triangle',.08)},win(){[523,659,784,1047].forEach((f,i)=>tone(f,f,.2,.14,'triangle',i*.12))},beep(){tone(520,520,.12,.14)}})[k]?.()}

/* ---------- saving: this device, and the page's shared store when signed in ---------- */
let bots=[],DB=null;const uid=()=>'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
try{bots=JSON.parse(localStorage.bb_bots||'[]').filter(b=>b&&b.id).map(b=>({...b,parts:tidy(b.parts)}))}catch{}
const keep=()=>{try{localStorage.bb_bots=JSON.stringify(bots)}catch{}};
const queue={},busy={};
function push(b){keep();if(!DB)return;queue[b.id]=b;clearTimeout(push.t);push.t=setTimeout(flush,1200)}
async function flush(){for(const id in queue){if(busy[id])continue;const b=queue[id];delete queue[id];busy[id]=1;try{await DB.doc('bots/'+id).set({name:b.name,parts:JSON.stringify(b.parts),brain:b.brain||'near',ammo:b.ammo||'ball',at:b.at||0,gone:!!b.gone})}catch(e){if(e?.code=='rate_limited'){queue[id]??=b}}busy[id]=0}if(Object.keys(queue).length)setTimeout(flush,3000)}
(async()=>{try{DB=await window.claude?.use?.('db');if(!DB)return;let first=true;DB.collection('bots').onSnapshot(s=>{for(const d of s.docs){const v=d.data(),o=bots.find(b=>b.id==d.id);if(o&&(o.at||0)>=(v.at||0))continue;let parts=[];try{parts=tidy(JSON.parse(v.parts))}catch{}const n={id:d.id,name:String(v.name||'Robot').slice(0,18),parts,brain:v.brain,ammo:v.ammo,at:+v.at||0,gone:!!v.gone};if(o)Object.assign(o,n);else bots.push(n);if(cur.id==d.id&&!n.gone&&mode=='build'&&!grab){cur=clone(n);hist=[];fut=[];show()}}
  if(first&&!s.metadata?.fromCache){first=false;for(const b of bots){const d=s.docs.find(d=>d.id==b.id);if(!d||(+d.data().at||0)<(b.at||0))queue[b.id]=b}flush()}keep();if($('garage').open)cards()},()=>{})}catch{}})();
const mine=()=>bots.filter(b=>!b.gone&&b.parts.length).sort((a,b)=>(b.at||0)-(a.at||0)),everyone=()=>[...mine(),...START];
const clone=b=>JSON.parse(JSON.stringify(b));

/* ---------- workshop ---------- */
let mode='build',cur,tool='add',sel={t:'b42',r:0},color='red',mir=true,xray=false,cat=0,hist=[],fut=[],grab=null,awake=0,lastKnow={};
const WS=new THREE.Scene();sky(WS);const wsLight=light(WS,22);WS.environmentIntensity=1.05;plate(WS,24,24,'#1e9440');
{const f=new THREE.Mesh(new THREE.CircleGeometry(150,40),std('#f2b84b',{roughness:.9}));f.rotation.x=-Math.PI/2;f.position.y=-.42;f.receiveShadow=true;WS.add(f);
 /* front marker: a big arrow so he knows which way the robot faces */
 const s=new THREE.Shape([[-1.2,0],[1.2,0],[0,1.5]].map(p=>new THREE.Vector2(...p)));const a=new THREE.Mesh(new THREE.ShapeGeometry(s),std('#fff',{roughness:.6}));a.rotation.x=-Math.PI/2;a.rotation.z=Math.PI;a.position.set(0,-.38,13);WS.add(a);
 /* spilled bricks around the baseplate */
 let q=7;const rr=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=rr()*6.28,d=19+rr()*24,m=partMesh(['b22','b42','b21','p42','s22','r22','b32','c11'][rr()*8|0],Object.keys(COL)[rr()*7|0]);m.position.set(Math.cos(a)*d,-.4,Math.sin(a)*d-3);m.rotation.y=rr()*6;m.scale.setScalar(1.500);WS.add(m)}}
let body=new THREE.Group();WS.add(body);const ghost=new THREE.Group();WS.add(ghost);
const okM=new THREE.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.6,emissive:'#ffffff',emissiveIntensity:.12}),noM=new THREE.MeshBasicMaterial({color:'#ff2222',transparent:true,opacity:.45});
const dimM=new THREE.MeshStandardMaterial({color:'#e4ecf2',roughness:.5,transparent:true,opacity:.5}),pickM=new THREE.MeshStandardMaterial({color:'#ffcd1c',emissive:'#ff9d00',emissiveIntensity:.25,roughness:.3});let picked=[];const gunM=new THREE.MeshStandardMaterial({color:'#ff9d3b',emissive:'#ff7a00',emissiveIntensity:.18,roughness:.3}),gunny=p=>GUNK.includes(job(p))||job(p)=='shield';
const XR={leg:'blue',arm:'green',head:'yellow',body:'white',loose:'black'};
const orbit={a:.55,e:.32,d:34,y:4.500};
/* two buttons that always turn the robot, whatever tool is picked and however big he is */
let spinV=0,spinKey=0;addEventListener('keyup',e=>{if(/^Arrow(Left|Right)$/.test(e.key))spinKey=0});addEventListener('blur',()=>spinKey=0);{const s=$('spin'),off=()=>{spinV=0;for(const b of s.children)b.classList.remove('on')};s.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();off();spinV=-b.dataset.s;orbit.a+=spinV*.12;b.classList.add('on');awake=0});for(const t of['pointerup','pointercancel','blur'])addEventListener(t,off);s.addEventListener('keydown',e=>{const b=e.target.closest('button');if(b&&/^(Enter| )$/.test(e.key))orbit.a-=b.dataset.s*.3})}
function wsCam(){const small=W<=760,ox=small?0:138,oy=small?100:0;cam.fov=38;cam.setViewOffset(W,H,ox,oy,W,H);const k=orbit.d*(small?1.35*Math.max(1,.62/(W/H)):Math.max(1,1.25/(W/H)));cam.position.set(Math.sin(orbit.a)*Math.cos(orbit.e)*k,orbit.y+Math.sin(orbit.e)*k,Math.cos(orbit.a)*Math.cos(orbit.e)*k);cam.lookAt(0,orbit.y,0)}
let gbox={},poser=null;function stand(){poser.root.position.copy(poser.O);const b=new THREE.Box3().setFromObject(poser.root,true);poser.root.position.y-=b.min.y}
function draw(){WS.remove(body);body=new THREE.Group();poser=null;if((tool=='pose'||tool=='power'||tool=='join')&&cur.parts.length){poser=rig(solid(cur.parts));rests(poser);if(tool=='join')poser.mesh.forEach((m,i)=>{const p=poser.parts[i],me=picked.some(q=>eq(q,p));if(me||p.j)m.traverse(o=>{if(o.isMesh)o.material=me?pickM:gunM})});if(tool=='power')poser.mesh.forEach((m,i)=>{const p=poser.parts[i],j=job(p),on=JOBS[j]&&j!='none',me=picked.some(q=>same(q,p)),gn=!me&&picked[0]&&gunny(picked[0])&&gunSet().some(q=>eq(q,p));if(me||gn||!on)m.traverse(o=>{if(o.isMesh)o.material=me?pickM:gn?gunM:dimM})});body.add(poser.root);stand();WS.add(body);return}const U0=xray||cur.parts.some(p=>p.g)?understand(cur.parts):null;gbox={};cur.parts.forEach((p,i)=>{const m=partMesh(p.t,xray?XR[U0.role[i]]:p.c),h=p.g&&U0.hand?.[i];if(p.g&&h==null)return;if(p.g){const b=U0.B[h],L=gripLen(p);gbox[i]={x0:b.x0,x1:b.x1,z0:b.z0,z1:b.z1,y0:b.y0*U-L+.4,y1:b.y0*U};gripAll(m,p,cur.parts,b)}else seat(m,p);body.add(m)});WS.add(body)}
function show(){draw();know();$('name').value=cur.name;ammoRow()}
let saveT;function changed(){if(cur.starter){cur.id=uid();delete cur.starter}cur.at=Date.now();const i=bots.findIndex(b=>b.id==cur.id),c=clone(cur);if(i<0)bots.push(c);else bots[i]=c;push(c);try{localStorage.bb_last=cur.id}catch{}show()}
function edit(f){const before=JSON.stringify(cur.parts);f();cur.parts=heldLast(cur.parts);if(JSON.stringify(cur.parts)==before)return false;hist.push(before);if(hist.length>80)hist.shift();fut=[];changed();return true}
function step(a,b){if(!a.length)return snd('no');b.push(JSON.stringify(cur.parts));cur.parts=JSON.parse(a.pop());picked=picked.map(q=>cur.parts.find(p=>same(p,q))).filter(Boolean);if(tool=='power')powers();if(tool=='join')joinPanel();snd('off');changed()}
function know(){const s=understand(cur.parts).stats,L=[['heart',s.v?s.hp:0,'Toughness'],['speed',Math.round(s.speed*10),'Speed']];
 if(s.wheels)L.push(['wheel',s.wheels,'Wheels']);else L.push(['legs',s.legs,'Legs']);L.push(['arms',s.arms,'Arms']);
 for(const[k,i,n]of[['jet','jet','Can fly'],['wings','wings','Glides'],['spring','jump','Super jump'],['blaster','blaster','Blaster'],['laser','laser','Laser'],['rocket','rocket','Rockets'],['cannon','cannon','Cannon'],['sword','sword','Sword'],['saw','saw','Buzz saw'],['glove','glove','Punch'],['shield','shield','Shield'],['core','core','Extra power'],['ant','aim','Better aim'],['dash','speed','Zoom'],['magnet','magnet','Magnet'],['heal','heal','Fix me']])if(s.c[k])L.push([i,s.c[k],n,k]);
 $('know').innerHTML=L.map(([i,n,t])=>`<span title="${t}" class="${n?'':'off'} ${n>(lastKnow[i]||0)&&!['heart','speed'].includes(i)&&lastKnow.ok?'new':''}">${ic(i)}${n}</span>`).join('');lastKnow={ok:1};L.forEach(([i,n])=>lastKnow[i]=n)}

/* finding where a brick goes */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function boxRay(o,d,b){let t0=0,t1=1e9,ax=-1;const lo=[b.x0,b.y0,b.z0],hi=[b.x1,b.y1,b.z1],O=[o.x,o.y,o.z],Q=[d.x,d.y,d.z];for(let i=0;i<3;i++){if(Math.abs(Q[i])<1e-7){if(O[i]<lo[i]||O[i]>hi[i])return null;continue}let a=(lo[i]-O[i])/Q[i],c=(hi[i]-O[i])/Q[i];if(a>c)[a,c]=[c,a];if(a>t0){t0=a;ax=i}if(c<t1)t1=c;if(t0>t1)return null}if(ax<0)return null;const n=[0,0,0];n[ax]=-Math.sign(Q[ax]);return{t:t0,n}}
function look(x,y){ndc.set(x/W*2-1,1-y/H*2);ray.setFromCamera(ndc,cam);const o=ray.ray.origin,d=ray.ray.direction;let best=null;cur.parts.forEach((p,i)=>{const b=box(p),h=p.g?gbox[i]&&boxRay(o,d,gbox[i]):boxRay(o,d,{...b,y0:b.y0*U,y1:b.y1*U});if(h&&(!best||h.t<best.t))best={...h,i}});
 if(d.y<0){const t=-o.y/d.y,p=o.clone().addScaledVector(d,t);if(Math.abs(p.x)<=12&&Math.abs(p.z)<=12&&(!best||t<best.t))best={t,n:[0,1,0],i:-1}}
 if(best)best.p=o.clone().addScaledVector(d,best.t);return best}
const twin=p=>{const[w]=foot(p.t,p.r);return{...p,x:-(p.x+w),r:p.r%2?4-p.r:p.r}},same=(a,b)=>a.t==b.t&&a.x==b.x&&a.y==b.y&&a.z==b.z;
let riders=[];const withR=q=>[q,...riders.map(o=>({...o,x:q.x+o.dx,y:q.y+o.dy,z:q.z+o.dz}))];
function spot(t,r,h){if(!h)return null;if(SIDEWAYS(t)&&!['jet','wings'].includes(t)&&(h.n[0]||h.n[2]))r=h.n[0]>0?1:h.n[0]<0?3:h.n[2]<0?2:0;const hf=D[t].half?2:1,J=v=>Math.round(v*hf)/hf,[w,d]=foot(t,r),hh=D[t].h,B=cur.parts.map(box),[nx,ny,nz]=h.n,p=h.p,on=h.i>=0?B[h.i]:null;
 let x=nx>0?on.x1:nx<0?on.x0-w:J(p.x-w/2),z=nz>0?on.z1:nz<0?on.z0-d:J(p.z-d/2),y=ny>0?(on?on.y1:0):ny<0?Math.round(p.y/U)-hh:Math.round(p.y/U-hh/2);
 if(hf==1){x=Math.round(x);z=Math.round(z)}y=Math.max(0,y);let best=null;const q={t,r};
 for(let dy=-7;dy<=7;dy++)for(let dx=-2;dx<=2;dx+=1/hf)for(let dz=-2;dz<=2;dz+=1/hf){const c=Math.abs(dx)*1.100+Math.abs(dz)*1.100+Math.abs(dy)*.45+(nx||nz?0:Math.abs(dy)*.6);if(best&&c>=best.c||c>4.200)continue;q.x=x+dx;q.y=y+dy;q.z=z+dz;if(q.y<0||q.y+hh>62||Math.abs(q.x+w/2)>12||Math.abs(q.z+d/2)>12)continue;
  if(mir&&q.x<0&&q.x+w>0&&(w%2==0||hf==2)&&q.x!=-w/2&&Math.abs(q.x+w/2)<=1)continue;
  if(riders.length){const l=withR(q),bs=l.map(box);if(l.some(o=>o.y<0)||bs.some(b=>B.some(o=>hits(o,b)))||!l.some((o,n)=>o.y==0||cur.parts.some((c,i)=>fits(o,c,bs[n],B[i]))))continue;best={x:q.x,y:q.y,z:q.z,c};continue}
  const b=box(q);if(B.some(o=>hits(o,b)))continue;const back=grab&&!riders.length&&q.x==grab.p.x&&q.y==grab.p.y&&q.z==grab.p.z&&(!D[t].face||r==grab.p.r);const floor=q.y==0&&!(q.x%1)&&!(q.z%1)&&!SIDEWAYS(t)&&t!='saw'&&t!='fin'&&!(on&&ny==0&&p.y>1.250)&&!(on&&ny>0);if(q.y==0?!floor&&!cur.parts.some((o,i)=>fits(q,o,b,B[i]))&&!back:!back&&!cur.parts.some((o,i)=>fits(q,o,b,B[i])))continue;best={x:q.x,y:q.y,z:q.z,c}}
 return best&&{t,r,x:best.x,y:best.y,z:best.z}}
const pair=p=>{if(riders.length)return withR(p);if(!mir)return[p];const m=twin(p);return same(m,p)||hits(box(m),box(p))||cur.parts.some(o=>hits(box(o),box(m)))?[p]:[p,m]};
function setGhost(p,bad){ghost.clear();if(!p)return;for(const q of bad?[p]:pair(p))ghost.add(seat(partMesh(q.t,color,bad?noM:okM),q))}
let aim=null;
let lastHit=null;
function hover(x,y,t=sel.t,r=sel.r){const h=lastHit=look(x,y);aim=spot(t,r,h);if(aim)setGhost(aim);else if(h&&h.i>=0){const[w,d]=foot(t,r);setGhost({t,r,x:Math.round(h.p.x-w/2),y:Math.round(h.p.y/U),z:Math.round(h.p.z-d/2)},true)}else setGhost(null);return aim}
/* say why it will not go there */
function whyNot(t){snd('no');const n=lastHit?.n;if(SIDEWAYS(t))say('This piece needs studs on the side. Put it on a Side studs brick.');else if(D[t].ball)say('Ball pieces snap under a brick or onto its side.');else if(NOHOLES.has(t))say('Its studs are on top, so it hangs under a brick.');else say(n&&n[1]==0?'No studs there. Try the top of a brick, or underneath.':'Studs have to line up with the holes underneath.')}
function put(c=color){{const wp=D[sel.t].k==3&&lastHit?.i>=0&&!drag?.x0;if(wp){const R=understand(cur.parts);if(R.role[lastHit.i]=='arm'){const b=box(cur.parts[lastHit.i]),l=R.limbs.find(l=>l.parts.includes(lastHit.i));aim=null;setGhost(null);give(mir?[1,-1]:[l.side],c);return true}}}if(!aim){if(lastHit?.i>=0)whyNot(sel.t);else snd('no');return false}const a=pair({...aim,c}).map(p=>({...p,c}));if(cur.parts.length+a.length>300){say('That is a lot of bricks! 300 is the most.');return false}edit(()=>cur.parts.push(...a));snd('snap');aim=null;setGhost(null);return true}
/* a weapon tapped onto an arm goes straight into that hand */
function give(sides,c){const was=gunMode,t=sel.t;gunMode='one';for(const v of sides){if(!understand(cur.parts).limbs.some(l=>l.kind=='arm'&&l.side==v))continue;const p={t,x:v>0?8:-10,y:0,z:7,r:0,c};cur.parts=cur.parts.filter(o=>!(o.g&&o.g.s==v&&!o.g.f&&o.x==p.x&&o.z==p.z&&Math.abs(o.x)>=8));cur.parts=heldLast([...cur.parts,p]);picked=[p];hold(v)}gunMode=was;picked=[];say('He is holding it')}
const withTwin=i=>{const p=cur.parts[i],o=[i];if(mir){const m=twin(p),j=cur.parts.findIndex((q,k)=>k!=i&&same(q,m));if(j>=0)o.push(j)}return o};

/* bending joints: the part you grab swings round its ball, in the plane you are looking at */
function hitPart(x,y){if(!poser)return -1;ndc.set(x/W*2-1,1-y/H*2);ray.setFromCamera(ndc,cam);poser.root.updateMatrixWorld(true);let best=null;for(const m of poser.mesh)if(m){const h=ray.intersectObject(m,true)[0];if(h&&(!best||h.distance<best.d))best={d:h.distance,i:m.userData.i}}return best?cur.parts.findIndex(p=>same(p,poser.parts[best.i])):-1}
function grabLimb(x,y){if(!poser)return null;ndc.set(x/W*2-1,1-y/H*2);ray.setFromCamera(ndc,cam);poser.root.updateMatrixWorld(true);let best=null;for(const m of poser.mesh)if(m){const h=ray.intersectObject(m,true)[0];if(h&&(!best||h.distance<best.d))best={d:h.distance,i:m.userData.i}}
 const g=best&&poser.segOf[best.i];if(!g)return null;const key=g.userData.key,list=[{g,s:1}];if(mir){const p=poser.parts[key],m=twin(p),j=poser.parts.findIndex((q,k)=>k!=key&&same(q,m)),t=j>=0&&[...poser.hinges,...poser.limbs.flatMap(l=>[l.g,...l.sub.map(s=>s.g)])].find(q=>q.userData.key==j);if(t)list.push({g:t,s:-1})}
 const c=g.getWorldPosition(V()).project(cam);return{list,g,cx:(c.x+1)/2*W,cy:(1-c.y)/2*H,a:null}}
function bendTo(o,x,y){const a=Math.atan2(o.cy-y,x-o.cx);if(o.a==null)o.a=Math.atan2(o.cy-press.y,press.x-o.cx);let d=a-o.a;d=Math.atan2(Math.sin(d),Math.cos(d));o.a=a;const fl=o.g.userData.flip;if(fl){const ax=V(1,0,0).applyQuaternion(o.g.getWorldQuaternion(new THREE.Quaternion())),c=ax.dot(cam.getWorldDirection(V()).negate());let t=2*Math.atan2(o.g.quaternion.x,o.g.quaternion.w);t=Math.atan2(Math.sin(t),Math.cos(t));t=clamp(t+(Math.abs(c)>.4?d*Math.sign(c):(y-(o.y??press.y))*.013),...fl);o.y=y;o.g.quaternion.set(Math.sin(t/2),0,0,Math.cos(t/2));if(o.list[1])o.list[1].g.quaternion.copy(o.g.quaternion);stand();return}
 if(Math.hypot(x-o.cx,y-o.cy)<12)return;const pq=o.g.parent.getWorldQuaternion(new THREE.Quaternion()),ax=cam.getWorldDirection(V()).negate().applyQuaternion(pq.invert()),dq=new THREE.Quaternion().setFromAxisAngle(ax,d);
 o.g.quaternion.premultiply(dq).normalize();if(o.list[1]){const q=o.g.quaternion;o.list[1].g.quaternion.set(q.x,-q.y,-q.z,q.w)}stand()}
function savePose(o){const ps=poser.parts,set=o.list.map(l=>[cur.parts.findIndex(p=>same(p,ps[l.g.userData.key])),l.g.quaternion.toArray().map(v=>+v.toFixed(4))]);edit(()=>set.forEach(([i,q])=>{if(i>=0)cur.parts[i]={...cur.parts[i],q}}));snd('snap')}
const ptr=new Map();let press=null;
const lift=e=>e.pointerType=='mouse'?0:54;
canvas.addEventListener('pointerdown',e=>{document.activeElement?.blur?.();if(mode!='build')return PLAY?.down?.(e);awake=0;canvas.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size>1){if(grab)dropBack();press=null;setGhost(null);return}
 if(tool=='pose'){const g=e.button==2?null:grabLimb(e.clientX,e.clientY);press={x:e.clientX,y:e.clientY,h:null,move:false,pose:g};if(g)snd('off');return}
 if(tool=='power'||tool=='join'){press={x:e.clientX,y:e.clientY,h:null,move:false,tap:1};return}
 const h=look(e.clientX,e.clientY);press={x:e.clientX,y:e.clientY,h,move:false,right:e.button==2,touch:e.pointerType!='mouse'};
 if(press.right)return;
 if(tool=='hand'&&h&&h.i>=0){const p=cur.parts[h.i],is=p.j?cur.parts.map((_,i)=>i).filter(i=>cur.parts[i].j==p.j):withTwin(h.i);riders=p.j?is.filter(i=>i!=h.i).map(i=>{const o={...cur.parts[i]};delete o.g;return{...o,dx:o.x-p.x,dy:o.y-p.y,dz:o.z-p.z}}):[];grab={before:JSON.stringify(cur.parts),p:{...p,g:undefined}};cur.parts=cur.parts.filter((_,i)=>!is.includes(i));draw();snd('off');hover(e.clientX,e.clientY,p.t,p.r)}
 else if(tool=='add'&&press.touch)hover(e.clientX,e.clientY)});
canvas.addEventListener('pointermove',e=>{if(mode!='build')return PLAY?.move?.(e);const q=ptr.get(e.pointerId);
 if(!q){if(tool=='add'&&e.pointerType=='mouse'&&!drag)hover(e.clientX,e.clientY);return}
 const dx=e.clientX-q.x,dy=e.clientY-q.y;
 if(ptr.size==2){const[a,b]=[...ptr.values()],d0=Math.hypot(a.x-b.x,a.y-b.y);q.x=e.clientX;q.y=e.clientY;const d1=Math.hypot(a.x-b.x,a.y-b.y);orbit.d=clamp(orbit.d*d0/Math.max(20,d1),12,70);orbit.a-=dx*.003;orbit.y=clamp(orbit.y+dy*.012,0,18);return}
 q.x=e.clientX;q.y=e.clientY;if(!press)return;if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>9)press.move=true;
 if(press.pose){bendTo(press.pose,e.clientX,e.clientY);return}
 if(grab){hover(e.clientX,e.clientY-lift(e),grab.p.t,grab.p.r);return}
 if(!press.move)return;
 if(tool=='add'&&press.touch&&press.h?.i>=0){hover(e.clientX,e.clientY-lift(e));return}
 if((tool=='erase'||tool=='paint')&&press.h?.i>=0&&!press.right){const h=look(e.clientX,e.clientY);if(tool=='paint'&&h?.i>=0)paint(h.i);return}
 setGhost(null);aim=null;orbit.a-=dx*.008;orbit.e=clamp(orbit.e+dy*.006,-.25,1.45)});
function dropBack(){riders=[];cur.parts=JSON.parse(grab.before);grab=null;draw();know()}
function up(e){if(mode!='build')return PLAY?.up?.(e);if(!ptr.delete(e.pointerId)||!press)return;const p=press;press=null;if(p.pose){if(p.move)savePose(p.pose);return}if(p.tap){if(!p.move){const i=hitPart(e.clientX,e.clientY);if(tool=='join'){if(i>=0){const p=cur.parts[i],set=p.j?cur.parts.filter(o=>o.j==p.j):[p],on=picked.some(q=>eq(q,p));picked=on?picked.filter(q=>!set.some(o=>eq(o,q))):[...picked,...set.filter(o=>!picked.some(q=>eq(q,o)))];snd(on?'off':'snap')}draw();joinPanel();return}if(i>=0&&gunMode=='pick'&&picked[0]&&!picked[0].g&&!eq(cur.parts[i],picked[0])){const o=cur.parts[i],k=gun.findIndex(g=>eq(g,o));k>=0?gun.splice(k,1):gun.push(o);snd('snap')}else if(i>=0){if(gunMode=='pick')gunMode='all';picked=withTwin(i).map(j=>cur.parts[j]);gunSet();snd('snap')}else{picked=[];gun=[];if(gunMode=='pick')gunMode='all'}draw();powers()}return}
 if(grab){const g=grab;if(aim){const a=riders.length?withR({...g.p,...aim,c:g.p.c}).map(({dx,dy,dz,...q})=>q):pair({...aim,c:g.p.c}).map(q=>({...q,c:g.p.c,...(g.p.do?{do:g.p.do}:{}),...(g.p.q?{q:g.p.q}:{})}));riders=[];grab=null;const now=[...cur.parts,...a];cur.parts=JSON.parse(g.before);edit(()=>cur.parts=now)||show();snd('snap')}else{const t=g.p.t;dropBack();whyNot(t)}aim=null;setGhost(null);return}
 if(p.right)return;
 if(tool=='add'){if(!p.move||(p.touch&&p.h?.i>=0)){if(!p.touch||!aim)hover(e.clientX,e.clientY-(p.move?lift(e):0));if(aim||p.h)put()}return}
 if(p.move||!p.h||p.h.i<0)return;
 if(tool=='erase'){const is=withTwin(p.h.i);edit(()=>cur.parts=cur.parts.filter((_,i)=>!is.includes(i)));snd('off')}
 if(tool=='paint')paint(p.h.i)}
function paint(i){if(edit(()=>withTwin(i).forEach(j=>cur.parts[j].c=color)))snd('snap')}
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);if(grab)dropBack();press=null;aim=null;setGhost(null);PLAY?.up?.(e)});
canvas.addEventListener('pointerleave',()=>{if(!ptr.size&&!drag){setGhost(null);aim=null}});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();if(mode=='build')orbit.d=clamp(orbit.d*Math.exp(e.deltaY*.001),12,70)},{passive:false});

/* dragging a part out of the tray */
let drag=null;
$('parts').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b)drag={t:b.dataset.t,x:e.clientX,y:e.clientY,out:false,touch:e.pointerType!='mouse'}});
addEventListener('pointermove',e=>{if(!drag)return;const r=$('tray').getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientY>=r.top&&e.clientX<=r.right&&e.clientY<=r.bottom;if(!inside){if(!drag.out){drag.out=true;chooseTool('add');choose(drag.t)}hover(e.clientX,e.clientY-(drag.touch?54:0))}else if(drag.out)setGhost(aim=null)});
addEventListener('pointerup',()=>{if(drag?.out){if(aim)put();setGhost(null);noClick=Date.now()}drag=null});addEventListener('pointercancel',()=>{drag=null;setGhost(null)});
let noClick=0;
$('parts').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&Date.now()-noClick>200){choose(b.dataset.t);chooseTool('add');wakeSound();snd('off');if(D[b.dataset.t].k==3)say('Tap an arm and he will hold it');else if(SIDEWAYS(b.dataset.t))say('Goes on a brick with side studs')}});
function choose(t){if(sel.t!=t)sel={t,r:0};document.querySelectorAll('#parts button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));if(t=='blaster'!=!$('ammo').hidden)ammoRow()}
function trayFill(){const l=Object.keys(D).filter(t=>D[t].k==cat),im=shots(l.map(t=>partMesh(t,color)));$('parts').innerHTML=l.map((t,i)=>`<button data-t="${t}" aria-pressed="${t==sel.t}"><img src="${im[i]}" alt="" draggable="false">${D[t].n}</button>`).join('')}
const CATS=[['brick','Bricks'],['face','Robot parts and joints'],['wheel','Moving parts'],['blaster','Weapons'],['panel','Side panels']];
$('cats').innerHTML=CATS.map(([i,n],k)=>`<button data-k="${k}" aria-label="${n}" title="${n}" aria-pressed="${k==0}">${ic(i)}</button>`).join('');
$('cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=+b.dataset.k;[...$('cats').children].forEach((c,i)=>c.setAttribute('aria-pressed',i==cat));trayFill();$('parts').scrollTo(0,0);ammoRow()};
$('colors').innerHTML=Object.entries(COL).map(([k,v])=>`<button data-c="${k}" aria-label="${k}" title="${k}" aria-pressed="${k==color}" style="background:${v}"></button>`).join('');
$('colors').onclick=e=>{const b=e.target.closest('button');if(!b)return;color=b.dataset.c;[...$('colors').children].forEach(c=>c.setAttribute('aria-pressed',c==b));trayFill()};
const AMMO=[['ball','Plain shots'],['fire','Fire shots: keep burning'],['ice','Ice shots: slow them down'],['zap','Zap shots: drain their power']];
function ammoRow(){const on=cat==3&&cur.parts.some(p=>p.t=='blaster'&&!p.do)||cat==3&&sel.t=='blaster';$('ammo').hidden=!on;if(on)$('ammo').innerHTML=AMMO.map(([k,n])=>`<button data-a="${k}" title="${n}" aria-label="${n}" aria-pressed="${(cur.ammo||'ball')==k}">${ic(k)}</button>`).join('')}
$('ammo').onclick=e=>{const b=e.target.closest('button');if(b){cur.ammo=b.dataset.a;changed();say(AMMO.find(a=>a[0]==cur.ammo)[1])}};
const TOOLS=[['add','brick','Build'],['hand','hand','Move'],['pose','elbow','Bend'],['power','power','Powers'],['join','link','Connect'],['paint','paint','Paint'],['erase','erase','Take off'],['turn','turn','Turn'],['mirror','mirror','Both sides'],['xray','xray','Legs, arms'],['wake','wake','Wake up'],['camera','camera','Photo'],['dice','dice','Surprise']];
$('tools').innerHTML=TOOLS.map(([k,i,n])=>`<button class="key" data-t="${k}" title="${n}" aria-label="${n}">${ic(i)}${n}</button>`).join('');
function chooseTool(t){const was=tool;tool=t;if(was!=t){if(t=='power'){const q=cur.parts.find(p=>GUNK.includes(job(p)))||null;picked=q?withTwin(cur.parts.indexOf(q)).map(j=>cur.parts[j]):[];powers()}if([was,t].some(k=>k=='pose'||k=='power'||k=='join'))draw()}const side=t=='power'||t=='join';$('tray').hidden=side;$('powers').hidden=!side;if(t=='join'&&was!='join'){picked=[];joinPanel()}$('build').classList.toggle('pw',side);if(t=='pose'&&was!='pose')say('Grab an arm, leg or head and bend it');setGhost(null);aim=null;marks()}
function marks(){for(const b of $('tools').children){const t=b.dataset.t;if(['add','hand','pose','power','join','paint','erase'].includes(t))b.setAttribute('aria-pressed',tool==t);if(t=='mirror')b.setAttribute('aria-pressed',mir);if(t=='xray')b.setAttribute('aria-pressed',xray)}}
let lastM=[0,0];addEventListener('pointermove',e=>lastM=[e.clientX,e.clientY],true);
function turn(){sel.r=(sel.r+1)%4;snd('off');if(ghost.children.length)hover(...lastM)}
$('tools').onclick=e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;
 if(['add','hand','pose','power','join','paint','erase'].includes(t))return chooseTool(t);
 if(t=='turn'){turn();say(['Facing front','Facing sideways','Facing back','Facing the other side'][sel.r])}
 if(t=='mirror'){mir=!mir;marks();say(mir?'Both sides build together':'One side at a time')}
 if(t=='xray'){xray=!xray;marks();draw();if(xray&&(tool=='pose'||tool=='power'||tool=='join'))chooseTool('add');if(xray)say('Blue = legs. Green = arms. Yellow = head. Black = loose bricks.')}
 if(t=='wake'){awake=awake?0:4;if(awake)aliveOn()}
 if(t=='camera')$('pFile').click();
 if(t=='dice'){const c={id:uid(),name:pick(['Zip','Clank','Turbo','Bolt','Rocky','Sparky','Gizmo','Crunch'])+' '+(Math.random()*90+10|0),parts:surprise(),brain:pick(['near','far']),ammo:pick(AMMO)[0]};open(c);changed();awake=2;aliveOn();snd('win')}};
let alive=null;function aliveOn(){if(alive)WS.remove(alive.root);if(!cur.parts.length){awake=0;return}alive=rig(solid(cur.parts));WS.add(alive.root);alive.root.position.copy(alive.O);snd('whoosh')}
function open(b){cur=clone(b);cur.starter=!!b.starter;hist=[];fut=[];awake=0;try{localStorage.bb_last=cur.id}catch{}const s=cur.parts.length?Math.max(...cur.parts.map(p=>box(p).y1))*U:4;orbit.y=clamp(s/2,3,10);orbit.d=clamp(18+s*1.700,28,60);lastKnow={};const po=cur.parts.some(p=>p.q);tool=po?'pose':tool=='pose'||tool=='power'||tool=='join'?'add':tool;picked=[];$('tray').hidden=false;$('powers').hidden=true;$('build').classList.remove('pw');marks();show()}
let toastT;function say(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,2600)}
for(const[i,n]of[['bGarage','garage'],['bUndo','undo'],['bRedo','redo'],['bQuit','back'],['pX','x'],['vL','back'],['vR','next']])$(i).innerHTML=ic(n);
$('bSound').innerHTML=ic(quiet?'mute':'sound');$('bSound').onclick=()=>{quiet=!quiet;$('bSound').innerHTML=ic(quiet?'mute':'sound');try{localStorage.bb_quiet=quiet?'1':'0'}catch{}};
document.querySelectorAll('dialog .x').forEach(b=>{b.innerHTML=ic('x');b.onclick=()=>b.closest('dialog').close()});
$('bUndo').onclick=()=>step(hist,fut);$('bRedo').onclick=()=>step(fut,hist);
$('name').onchange=()=>{cur.name=$('name').value.trim()||'Robot';changed()};$('name').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
addEventListener('keydown',e=>{if(e.target.matches('input')||mode!='build'||document.querySelector('dialog[open]'))return;const k=e.key.toLowerCase();if((e.metaKey||e.ctrlKey)&&k=='z'){e.preventDefault();e.shiftKey?step(fut,hist):step(hist,fut)}else if(k=='arrowleft'||k=='arrowright'){e.preventDefault();spinKey=k=='arrowleft'?1:-1}else if(k=='r')turn();else if(k=='m'){mir=!mir;marks()}else if(k=='x')chooseTool('erase');else if(k=='b')chooseTool('add')});

/* move a weapon into a hand and raise that arm, or put it back where it was */
let gun=[],gunMode='all';
const eq=(o,p)=>same(o,p)&&!o.g==!p.g;
function gunSet(){const p=picked[0];if(!p)return gun=[];if(p.g)return gun=cur.parts.filter(o=>o.g&&o.g.s==p.g.s);const i=cur.parts.findIndex(o=>eq(o,p));if(gunMode=='all'||p.j)gun=gunPieces(cur.parts,i).map(k=>cur.parts[k]);else if(gunMode=='one')gun=[p];else gun=[p,...gun.filter(g=>g!=p&&!eq(g,p)).map(g=>cur.parts.find(o=>eq(o,g))).filter(Boolean)];return gun}
function hold(s){const p0=picked[0],set=gunSet().slice();if((p0.g?.s||0)==s)return;if(s&&set.some(q=>D[q.t].ball)){snd('no');return say('Arms, legs and necks can not be held. Pick other pieces.')}edit(()=>{const armOf=v=>{const R=understand(cur.parts),as=R.limbs.filter(l=>l.kind=='arm'),l=as.find(l=>l.side==v)||as[0];if(!l)return[];const own=(R.balls||[]).filter(b=>l.parts.includes(b.b)).map(b=>b.b);return(own.length?own:[Math.min(...l.parts)]).map(i=>R.parts[i])},drop=v=>{const l=cur.parts.filter(o=>o.g&&o.g.s==v);if(!l.length)return;const a=armOf(v),q=(l.find(o=>!o.g.f)||l[0]).g.q||[];a.forEach((o,i)=>{if(q[i])o.q=q[i];else delete o.q});l.forEach(o=>delete o.g)};
  const mine=set.map(g=>cur.parts.find(o=>eq(o,g))).filter(Boolean),p=cur.parts.find(o=>eq(o,p0));if(p.g)drop(p.g.s);
  if(s){drop(s);const a=armOf(s);if(!a.length)return;for(const o of mine)if(o!=p)o.g={s,f:1};p.g={s,q:a.map(o=>o.q||null)};a.forEach((o,i)=>o.q=i?rot(-.24,0):rot(a.length>1?-1.250:-1.450,0));if(!p.do&&D[p.t].k!=3)p.do={k:'blaster',w:'press',a:'ball',s:1}}});
 picked=[cur.parts.find(q=>same(q,p0))].filter(Boolean);snd('snap');draw();if(tool=='power')powers();if(s)say('Now he aims it when he shoots');else if(p0.y==0&&Math.abs(p0.x)>=8)say('He put it down next to him. Use Move to snap it on.')}
/* connect: chosen pieces become one piece that moves, gets held and fires together */
function joinPanel(){const n=picked.length,js=new Set(picked.map(p=>p.j||0)),one=n>1&&js.size==1&&!js.has(0),arms=one&&understand(cur.parts).stats.arms,held=picked[0]?.g?.s||0;
 $('powers').innerHTML=n?`<h3 style="font-size:20px">${n} piece${n>1?'s':''} picked</h3><div class="g2">${one?btn('c','cut','cut','Break apart'):btn('c','join','link','Connect',n>1)}${btn('c','clear','x','Start over')}</div>${one?'':`<p class="tip">${ic('tap')}Tap more pieces, then tap Connect.</p>`}${arms?`<h3>Where is it?</h3><div class="g3">${[[1,'handL','Left hand'],[-1,'handR','Right hand'],[0,'body','On body']].map(([v,i,t])=>btn('h',v,i,t,held==v)).join('')}</div>`:''}${one?`<h3>What can it do?</h3><div class="g2">${btn('c','power','power','Powers')}</div>`:''}`:`<div class="none">${ic('link')}<b>Tap the pieces you want to connect</b></div>`}
let lastJ=0;
function joinDo(g,k){if(g=='c'&&k=='clear')picked=[];
 if(g=='c'&&k=='join'){if(picked.length<2)return say('Pick at least two pieces');const id=Math.max(0,...cur.parts.map(p=>p.j||0))+1,old=picked;edit(()=>old.forEach(q=>{const p=cur.parts.find(o=>eq(o,q));if(p)p.j=id}));picked=cur.parts.filter(p=>p.j==id);snd('win');say('Connected! Now they work as one piece')}
 if(g=='c'&&k=='cut'){const id=picked[0].j;if(picked[0].g){picked=[picked.find(p=>p.g&&!p.g.f)||picked[0]];hold(0)}edit(()=>cur.parts.forEach(p=>{if(p.j==id)delete p.j}));picked=[];snd('off')}
 if(g=='c'&&k=='power'){const l=picked.find(p=>GUNK.includes(job(p)))||picked[0];chooseTool('power');picked=[cur.parts.find(p=>eq(p,l))].filter(Boolean);gunSet();draw();powers();return}
 if(g=='h'){const id=picked[0].j,l=picked.find(p=>p.g&&!p.g.f)||picked.find(p=>GUNK.includes(job(p)))||picked.reduce((a,p)=>D[p.t].h>D[a.t].h?p:a);picked=[l];hold(+k);picked=cur.parts.filter(p=>p.j==id)}
 draw();joinPanel()}
/* the real numbers behind each weapon, shown as bars */
const SPECS={blaster:[4.600,.3,40,'Good at everything'],laser:[1.900,.12,36,'Never misses, but eats power'],rocket:[15,1.300,55,'Big boom, breaks buildings'],cannon:[15,1.500,55,'Big boom that chases them'],sword:[10,.6,8,'Strong up close'],saw:[3.200,.14,6,'Most damage, but you must touch them'],glove:[11,.8,7,'Knocks them far away'],fist:[9,.45,7,'Always there']};
function specs(k,s,a){const q=SPECS[k];if(!q)return'';const m=k=='blaster'?{ball:1,fire:.65,ice:.74,zap:.78}[a]||1:1,hit=q[0]*m*SZ[s],cd=k=='laser'?q[1]:q[1]*SC[s],tot=hit/cd+(a=='fire'&&k=='blaster'?3:0),row=(i,n,v)=>`<div>${ic(i)}<span>${n}</span><u><i style="width:${clamp(v*100,6,100)}%"></i></u></div>`;const tip=k=='blaster'&&a!='ball'?{fire:'Keeps burning them after you hit',ice:'Slows them so you can get away',zap:'Drains their power so they can not shoot'}[a]:q[3];return`<div class="spec">${row('bang','Each hit',hit/26)}${row('speed','How fast',.13/cd)}${row('reach','How far',q[2]/55)}${row('fight','Total damage',tot/24)}<b>${tip}</b></div>`}
/* powers: tap a piece, then choose with pictures */
const btn=(g,k,i,n,on)=>`<button data-g="${g}" data-k="${k}" aria-pressed="${!!on}">${ic(i)}<span>${n}</span></button>`;
let dots='';P.s0='<circle cx="12" cy="12" r="3" fill="currentColor"/>';P.s1='<circle cx="12" cy="12" r="6" fill="currentColor"/>';P.s2='<circle cx="12" cy="12" r="10" fill="currentColor"/>';
function powers(){const p=picked[0],el=$('powers');if(!p){el.innerHTML=`<div class="none">${ic('tap')}<b>Tap any piece on your robot</b></div>`;return}
 const k=job(p),j=JOBS[k]?k:'none',w=when(p),shot=j=='blaster',a=p.do?.a||cur.ammo||'ball',sz=p.do?.s??1,gun=GUNK.includes(j);
 el.innerHTML=`<div class="head"><img alt="" src="${shots([partMesh(p.t,p.c)])[0]}"><b>${D[p.t].n}</b><button id="tryIt" class="key">${ic('target')}Try it</button></div>
 ${(gun||j=='shield')&&understand(cur.parts).stats.arms?`${p.g?'':`<h3>Which pieces?</h3><div class="g3">${[['all','gunall','Whole gun'],['one','gunone','Just this'],['pick','link','I choose']].map(([k,i,n])=>btn('p',k,i,n,gunMode==k)).join('')}</div>`}<h3>Where is it?</h3><div class="g3">${[[1,'handL','Left hand'],[-1,'handR','Right hand'],[0,'body','On body']].map(([v,i,n])=>btn('g',v,i,n,(p.g?.s||0)==v)).join('')}</div>`:''}
 <h3>What does it do?</h3><div class="g3">${Object.entries(JOBS).map(([q,[i,n]])=>btn('k',q,i,n,q==j)).join('')}</div>
 ${PRESSY.includes(j)?`<h3>When?</h3><div class="g2">${Object.entries(WHEN).map(([q,[i,n]])=>btn('w',q,i,n,q==w)).join('')}</div>`:''}
 ${shot?`<h3>Shoots what?</h3><div class="g4">${[['ball','Plain'],['fire','Fire'],['ice','Ice'],['zap','Zap']].map(([q,n])=>btn('a',q,q,n,q==a)).join('')}</div>`:''}
 ${gun?specs(j,sz,a):''}${gun?`<h3>How big?</h3><div class="g3">${[['Small, fast'],['Medium'],['Big, slow']].map((n,i)=>btn('s',i,'s'+i,n,i==sz)).join('')}</div>`:''}`}
$('powers').onclick=e=>{if(e.target.closest('#tryIt'))return practice();const b=e.target.closest('button[data-g]');if(!b||!picked.length)return;if(tool=='join')return joinDo(b.dataset.g,b.dataset.k);const{g,k}=b.dataset,top=$('powers').scrollTop;if(g=='p'){gunMode=k;gunSet();draw();powers();if(k=='pick'){const l=picked[0];gunMode='all';chooseTool('join');picked=[l];draw();joinPanel();return}$('powers').scrollTop=top;return}if(g=='g'){hold(+k);$('powers').scrollTop=top;return}
 edit(()=>{for(const q of picked){const p=cur.parts.find(o=>same(o,q));if(p)p.do={k:JOBS[job(p)]?job(p):'none',w:when(p),a:p.do?.a||cur.ammo||'ball',s:p.do?.s??1,[g]:g=='s'?+k:k}}});picked=picked.map(q=>cur.parts.find(p=>same(p,q))).filter(Boolean);snd('snap');draw();powers();$('powers').scrollTop=top;if(g=='w')say(WHENT[k])};

/* garage */
function cards(){const l=everyone();$('cards').innerHTML='';const mk=(pic,name,go,on,del)=>{const d=document.createElement('div');d.className='card'+(on?' on':'');const b=document.createElement('button');b.innerHTML=pic;b.append(name);b.onclick=go;d.append(b);if(del){const x=document.createElement('button');x.className='d';x.innerHTML=ic('trash');x.setAttribute('aria-label','Delete '+name);x.onclick=()=>{if(!x.classList.contains('sure')){x.classList.add('sure');setTimeout(()=>x.classList.remove('sure'),2500);return}del()};d.append(x)}$('cards').append(d)};
 mk(`<span class="key" style="width:84px;height:84px;margin-bottom:12px;background:var(--sun)">${ic('plus')}</span>`,'New robot',()=>{open({id:uid(),name:'New robot',parts:[],brain:'near',ammo:'ball'});$('garage').close();chooseTool('add')});
 l.forEach(b=>mk(`<img src="${botPic(b)}" alt="">`,b.name,()=>{open(b);$('garage').close()},b.id==cur.id,b.starter?null:()=>{const o=bots.find(q=>q.id==b.id);o.gone=true;o.at=Date.now();push(o);if(cur.id==b.id)open(everyone()[0]);cards()}))}
$('bGarage').onclick=()=>{cards();$('garage').showModal()};

/* a photo of the real robot: pin it, and let Claude rebuild it if it can */
let photo=[],ask=null;
$('pFile').onchange=async e=>{const fs=[...e.target.files].slice(0,5);e.target.value='';if(!fs.length)return;const got=[];for(const f of fs)try{const im=await createImageBitmap(f),k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);got.push({blob:await new Promise(r=>c.toBlob(r,'image/jpeg',.88)),url:c.toDataURL('image/jpeg',.8)})}catch{}
 if(!got.length)return say('That picture would not open. Try a JPG or a screenshot.');photo=got;const see=i=>{$('pImg').src=got[i].url;[...$('pAll').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j))};$('pAll').innerHTML='';if(got.length>1)got.forEach((g,i)=>{const b=document.createElement('button');b.style.backgroundImage=`url(${g.url})`;b.setAttribute('aria-label','Photo '+(i+1));b.onclick=()=>see(i);$('pAll').append(b)});see(0);
 $('pic').hidden=false;$('pMagic').innerHTML=ic('wand')+'Copy it';$('pMagic').hidden=true;try{ask??=await window.claude?.use?.('sample');$('pMagic').hidden=!(ask&&(await ask.limits?.())?.images)}catch{}};
$('pX').onclick=()=>$('pic').hidden=true;
$('pMagic').onclick=async()=>{$('pMagic').disabled=true;say('Looking at your robot...');try{
 const r=await ask.json(`The photos show one child's robot built from toy bricks, from one or more sides. Work out which side is the front, then describe it as JSON so a brick builder can rebuild a close copy. Reply with only one JSON object, with these keys:
joints: "ball" if it is a slim figure whose arms and legs are thin pieces linked by ball joints (elbows, knees), or "brick" if it is chunky stacked bricks
name: a short fun robot name (max 14 letters)
backColor, earColor: colors of the back of the body and of the sides of the head (only matter for "ball")
base: "legs", "wheels" or "spring"
bodyWidth: 2, 4 or 6 (studs, how wide the chest is) ; bodyHeight: 1-5 bricks ; legHeight: 0-5 bricks ; armLength: 0-4 bricks (0 = no arms)
bodyColor, legColor, footColor, armColor, shoulderColor, headColor: each one of ${Object.keys(COL).join(', ')}
rightHand (left side of the photo if it faces the camera), leftHand: each one of "", ${[...HANDS,'shield'].map(x=>`"${x}"`).join(', ')}; pick what the thing in the hand looks most like
cannon: true if a tube sticks up behind a shoulder; back: "", "jet", "wings", "both" or "tank" (a round barrel lying across the back) ; chest: "", "core" or "teeth" ; eyes: "eyes", "visor" or "studs" (plain studs used as eyes) ; top: "plate", "dome", "antenna", "horns" or "cap" (a flat brim sticking out in front)`,{images:photo.map(p=>p.blob)});
 if(!r||typeof r!='object')throw 0;const parts=r.joints=='ball'?cookBall(r):cook(r);if(!parts.length)throw 0;open({id:uid(),name:String(r.name||'Real robot').slice(0,18),parts,brain:'near',ammo:'ball'});changed();awake=2;aliveOn();snd('win');say('Here is a start. Now fix the details!')}catch(e){say(e?.code=='rate_limited'?'Too many tries right now. Wait a bit.':'I could not copy that one. Try a clear photo from the front.');if(e?.code=='not_granted')$('pMagic').hidden=true}$('pMagic').disabled=false};
