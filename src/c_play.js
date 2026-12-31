
/* ---------- battle arena and brick town ---------- */
let PLAY=null;
const BLK={};function blockMesh(w,h,d,c){const k=[w,h,d].join();const g=BLK[k]??=new Shape3().box('main',w,h*U,d,0,h*U/2,0).studs(w,d,h).done().main;const m=new THREE.Mesh(g,mat('c:'+c));m.castShadow=m.receiveShadow=true;return m}
const boltG=new THREE.SphereGeometry(.26,10,8),beamG=new THREE.CylinderGeometry(1,1,1,8).rotateX(Math.PI/2).translate(0,0,.5),bitG=new Shape3().cyl('main',.42,.36,0,.18,0,'y',.42,12).cyl('main',.28,.16,0,.42,0,'y',.28,10).done().main,puffG=new THREE.SphereGeometry(1,12,8);
const SHOT={ball:'#ffe45c',fire:'#ff6a13',ice:'#8fe6ff',zap:'#c06bff'},shotM={};for(const k in SHOT)shotM[k]=new THREE.MeshBasicMaterial({color:SHOT[k]});
const GUN={blaster:{cd:.3,en:4},rocket:{cd:1.300,en:20},cannon:{cd:1.500,en:18},sword:{cd:.6,en:5},glove:{cd:.8,en:8},fist:{cd:.45,en:4},saw:{cd:.14,en:1.700},laser:{cd:0,en:24}};
const SZ=[.6,1,1.700],SC=[.55,1,1.800],SE=[.6,1,1.600];
class Bot{constructor(G,b,x,z,yaw,brain){b.parts=solid(b.parts);this.G=G;this.b=b;this.R=rig(b.parts);this.S=this.R.stats;this.o=new THREE.Group();this.o.add(this.R.root);this.p=V(x,0,z);this.v=V();this.yaw=yaw;this.max=this.hp=this.S.hp;this.en=100;this.brain=brain||b.brain||'near';this.cd={};this.t=rnd(0,9);this.walk=0;this.fly=0;this.swing=0;this.aim=0;this.burn=this.slow=0;this.think=0;this.lost=new Set;this.start=b.parts.length;this.ground=true;this.in={mx:0,mz:0,use:{}};this.beam=new THREE.Mesh(beamG,new THREE.MeshBasicMaterial({color:'#ff3355',transparent:true,opacity:.85}));this.beam.visible=false;G.scene.add(this.o,this.beam);this.h=this.R.height;this.r=this.R.radius;
  if(this.S.c.shield){this.bub=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:'#9fe8ff',transparent:true,opacity:.28,depthWrite:false}));this.bub.scale.setScalar(Math.max(this.h/2,this.r)+1);this.bub.position.y=this.h/2;this.bub.visible=false;this.o.add(this.bub)}}
 can(k){return !GUN[k]?this.live(k):(this.R.guns[k]||[]).some(g=>!g.gone)}
 live(t,w){return this.b.parts.some((p,i)=>job(p)==t&&!this.lost.has(i)&&(!w||w(when(p))))}
 mid(){return V(this.p.x,this.p.y+this.h*.55,this.p.z)}
 fwd(){return V(Math.sin(this.yaw),0,Math.cos(this.yaw))}
 muzzle(g,k){const d=D[this.b.parts[g.i].t],m=d.mz||(k=='cannon'?[0,d.h*U,0]:[0,d.h*U/2,d.d/2]);return g.m.localToWorld(V(...m))}
 hurt(d,from,o={}){if(this.dead||this.G.over)return;d*=.55;if(this.guard){d*=.15;snd('snap');this.bubT=.15}else snd('hit');this.hitT=1.500;this.hp=Math.max(0,this.hp-d);if(o.fire&&!this.guard)this.burn=2.500;if(o.ice&&!this.guard)this.slow=1.700;if(o.zap&&!this.guard)this.en=Math.max(0,this.en-9);if(o.kick){const k=this.p.clone().sub(from).setY(0).normalize().multiplyScalar(o.kick*(this.guard?.3:1));this.v.add(k);this.v.y+=o.kick*.35}
  const want=Math.floor((1-this.hp/this.max)*.55*this.start);let n=0;while(this.lost.size<want&&n++<3)this.shed(from);
  if(this.hp<=0)this.die()}
 shed(from){const R=this.R,all=this.b.parts.map((_,i)=>i).filter(i=>!this.lost.has(i)),mid=this.mid();let best=null;
  for(let n=0;n<7;n++){const i=pick(all);if(i==R.main)continue;const left=new Set(all);left.delete(i);const main=R.comps(left).find(c=>c.includes(R.main))||[],gone=all.filter(j=>!main.includes(j));if(gone.length>6)continue;const w=R.mesh[i].getWorldPosition(V()),s=w.distanceTo(mid)-(from?w.distanceTo(from)*.5:0)-gone.length*.6;if(!best||s>best.s)best={s,gone}}
  if(best){best.gone.forEach(i=>this.drop(i,from));this.after()}}
 drop(i,from,pow=1){if(this.lost.has(i))return;this.lost.add(i);const m=this.R.mesh[i];this.G.toss(m,from||this.p,pow);for(const k in this.R.guns)for(const g of this.R.guns[k])if(g.i==i)g.gone=true}
 after(){const R=this.R,B=R.B.filter((_,i)=>!this.lost.has(i));if(B.length)this.dropTo=Math.max(0,Math.min(...B.map(b=>b.y0))*U-R.lo);this.G.acts?.(this)}
 die(){this.dead=true;this.beam.visible=false;const c=this.mid();snd('boom');this.G.puff(c,4,'#ffd23f');this.b.parts.forEach((_,i)=>this.drop(i,c,2.200));this.G.shake=1;this.G.fell?.(this)}
 fire(k,foe,dt,on){const g=(this.R.guns[k]||[]).filter(g=>!g.gone&&on(g.w));if(!g.length)return;const q=GUN[k],n=g.length;
  if(k=='laser'){if(this.en<3)return;this.en-=q.en*dt*SE[g[0].s];const o=this.muzzle(g[0],k),to=foe?foe.mid?foe.mid():foe.clone():o.clone().addScaledVector(this.fwd(),30),d=to.sub(o);let len=foe?Math.min(d.length(),36):30;d.normalize();if(foe&&d.dot(this.fwd())<.2)return;const bl=this.G.rayBlock(o,d,len);if(bl){len=bl.t;this.G.hitBlock(bl.b,dt*30*SZ[g[0].s])}this.beam.visible=true;this.beam.position.copy(o);this.beam.lookAt(o.clone().add(d));const w=(.1+.05*n)*SZ[g[0].s]+Math.random()*.05;this.beam.scale.set(w,w,len);if(!bl&&foe?.hurt&&o.distanceTo(foe.mid())<36){this.zap=(this.zap||0)+dt;if(this.zap>.12){this.zap=0;foe.hurt(1.900*(1+.5*(n-1))*SZ[g[0].s],o)}}if(!this.lt||this.t-this.lt>.18){this.lt=this.t;snd('whoosh')}this.aim=1;return}
  const one=g[((this.turn||0)+1)%n],z=one.s;if((this.cd[k]||0)>0||this.en<q.en*SE[z])return;this.turn=(this.turn||0)+1;this.cd[k]=q.cd*SC[z]/(1+.55*(n-1));this.en-=q.en*SE[z];
  if(D[k].melee){if(k!='saw'){this.swing=1;snd('whoosh')}else{this.swing=Math.max(this.swing,.3)}const reach=this.r+{sword:4.600,saw:2.800,glove:3.400,fist:3.200}[k];const hit=t=>{const d=t.clone().sub(this.p),y=Math.abs(d.y);d.y=0;return d.length()<reach&&y<this.h+1&&(d.length()<2||d.normalize().dot(this.fwd())>.3)};
   for(const f of this.G.bots)if(f!=this&&!f.dead&&this.G.foes(this,f)){const q=f.p.clone(),d=q.clone().sub(this.p).setY(0);q.sub(d.normalize().multiplyScalar(f.r));if(hit(q))f.hurt({sword:10,saw:3.200,glove:9,fist:7}[k]*SZ[z],this.p,{kick:k=='glove'?21:k=='fist'?8:k=='sword'?6:0})}
   for(const b of[...this.G.blocks]){const c=V(clamp(this.p.x,b.x0,b.x1),clamp(this.p.y,b.y0,b.y1),clamp(this.p.z,b.z0,b.z1));if(hit(c))this.G.hitBlock(b,(k=='saw'?5:20)*SZ[z])}return}
  const o=this.muzzle(one,k);let d;if(foe){const to=foe.mid?foe.mid():foe.clone(),T=o.distanceTo(to)/(k=='blaster'?44:22);if(foe.v)to.addScaledVector(foe.v,T*.75);d=to.sub(o).normalize();if(d.dot(this.fwd())<0)d=this.fwd()}else d=this.fwd();const sp=this.S.aim?.012:.04;d.x+=rnd(-sp,sp);d.y+=rnd(-sp,sp);d.z+=rnd(-sp,sp);d.normalize();if(k=='cannon'){d.y+=foe?1.200:.25;d.normalize()}else this.aim=1;
  if(k!='blaster'){const m=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(.03,.3,.5,12).rotateX(Math.PI/2),mat('c:red')),c=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,1,12).rotateX(Math.PI/2),mat('c:white'));a.position.z=.75;m.add(a,c);m.scale.setScalar([.7,1,1.500][z]);this.G.shoot(this,m,o,d,22,15*SZ[z],{rocket:1,lob:k=='cannon',foe,life:2.600});snd('rocket')}
  else{const a=one.a||this.b.ammo||'ball',m=new THREE.Mesh(boltG,shotM[a]);m.scale.set(1,1,2.600).multiplyScalar([.75,1,1.700][z]);this.G.shoot(this,m,o,d,44,{ball:4.600,fire:3,ice:3.400,zap:3.600}[a]*SZ[z],{[a]:1,shot:a,life:1.300,homing:this.S.aim&&foe});snd('shot')}}
 update(dt,foe){this.t+=dt;const I=this.in,G=this.G;this.beam.visible=false;for(const k in this.cd)this.cd[k]-=dt;this.en=Math.min(100,this.en+this.S.regen*dt);if(this.burn>0){this.burn-=dt;this.bt=(this.bt||0)+dt;if(this.bt>.4){this.bt=0;this.hp>3&&this.hurt(1.200);G.puff(this.mid().add(V(rnd(-1,1),rnd(-1,1),rnd(-1,1))),.7,'#ff8a1f')}}if(this.slow>0)this.slow-=dt;
  this.hitT=Math.max(0,(this.hitT||0)-dt);const live=!(G.wait>0)&&!G.over,near=live&&foe&&foe.p&&foe.p.distanceTo(this.p)<13+this.r||live&&foe&&!foe.p&&foe.distanceTo(this.p)<13,T={near,hit:live&&this.hitT>0,auto:live&&this.en>35};
  const inReach=foe&&(foe.p?foe.p.distanceTo(this.p)-foe.r:foe.distanceTo(this.p))<this.r+4.500,go=k=>w=>w=='press'?I.use[k]:T[w]&&(!D[k].melee||inReach);for(const k of['shield','jet','dash','magnet','heal'])if(this.live(k,w=>w!='press'&&T[w]))I.use[k]=1;
  if(I.use.dash&&this.can('dash')&&!(this.cd.dash>0)&&this.en>=16){this.en-=16;this.cd.dash=1.300;const m=Math.hypot(I.mx,I.mz),d=m>.1?V(I.mx/m,0,I.mz/m):this.fwd();this.v.addScaledVector(d,36);this.zoom=.3;snd('whoosh');G.puff(this.p.clone().add(V(0,1,0)),1.600,'#ffffff')}this.zoom=Math.max(0,(this.zoom||0)-dt);
  if(I.use.heal&&this.can('heal')&&this.en>2&&this.hp<this.max){this.en-=30*dt+this.S.regen*dt;this.hp=Math.min(this.max,this.hp+8*dt);if(Math.random()<dt*14)G.puff(this.mid().add(V(rnd(-2,2),rnd(-2,2),rnd(-2,2))),.5,'#5dff7c')}
  if(I.use.magnet&&this.can('magnet')&&this.en>2){this.en-=20*dt+this.S.regen*dt;const me=this.mid();if(foe?.v&&foe.p.distanceTo(this.p)<34){const d=this.p.clone().sub(foe.p).setY(0).normalize();foe.v.addScaledVector(d,75*dt);if(Math.random()<dt*16)G.puff(foe.mid(),.6,'#ff6bd0',me.clone().sub(foe.mid()).multiplyScalar(1.500))}if(this==G.me)for(const g of G.gold){const d=me.clone().sub(V(g.x,g.y,g.z));if(d.length()<24){d.normalize();g.x+=d.x*13*dt;g.z+=d.z*13*dt;g.y=Math.max(0,g.y+(d.y*13)*dt);g.m.position.x=g.x;g.m.position.z=g.z}}}
  const legs=this.R.limbs.filter(l=>l.kind=='leg'),up=legs.filter(l=>l.parts.some(i=>!this.lost.has(i))).length;const limp=legs.length?.45+.55*up/legs.length:1;
  this.guard=!!(I.use.shield&&this.can('shield')&&this.en>2);if(this.guard)this.en-=15*dt+this.S.regen*dt;if(this.bub){this.bub.visible=this.guard;this.bub.material.opacity=.25+Math.max(0,this.bubT||0)*2;this.bubT-=dt}
  const sp=this.S.speed*limp*(this.slow>0?.45:1)*(this.guard?.55:1)*(this.fly>.5?(this.S.wing?1.350:1.100):1),ml=Math.hypot(I.mx,I.mz),k=Math.min(1,ml)/(ml||1),ac=this.zoom>0?0:this.ground?9:5;
  this.v.x+=(I.mx*k*sp-this.v.x)*Math.min(1,ac*dt);this.v.z+=(I.mz*k*sp-this.v.z)*Math.min(1,ac*dt);
  const wantFly=I.use.jet&&this.can('jet')&&this.en>1;if(wantFly){this.en-=(this.S.wing?9:15)*dt+this.S.regen*dt*.7;this.v.y+=(9-this.v.y)*Math.min(1,5*dt);if(this.p.y>15)this.v.y=Math.min(this.v.y,0)}else this.v.y-=(this.S.wing&&this.v.y<0?11:30)*dt;
  if(I.use.jump&&this.ground&&!wantFly){this.v.y=this.S.jump;this.ground=false;snd('whoosh')}
  if(this.S.wing&&this.v.y<-6)this.v.y=-6;
  this.p.addScaledVector(this.v,dt);const L=G.size-this.r;this.p.x=clamp(this.p.x,-L,L);this.p.z=clamp(this.p.z,-L,L);
  let fl=0;for(const b of G.blocks){const nx=clamp(this.p.x,b.x0,b.x1),nz=clamp(this.p.z,b.z0,b.z1),dx=this.p.x-nx,dz=this.p.z-nz,d=Math.hypot(dx,dz),r=Math.min(this.r,2.200);if(d>=r)continue;if(b.y1<=this.p.y+1){fl=Math.max(fl,b.y1);continue}if(b.y0>=this.p.y+this.h)continue;if(d>.001){this.p.x=nx+dx/d*r;this.p.z=nz+dz/d*r}else{const o=[[b.x0-r,'x'],[b.x1+r,'x'],[b.z0-r,'z'],[b.z1+r,'z']].sort((a,c)=>Math.abs(this.p[a[1]]-a[0])-Math.abs(this.p[c[1]]-c[0]))[0];this.p[o[1]]=o[0]}this.bump=.3}
  this.bump=Math.max(0,(this.bump||0)-dt);
  if(this.p.y<=fl){if(this.v.y<-14)G.puff(this.p.clone(),1.300,'#ffffff');this.p.y=fl;this.v.y=Math.max(0,this.v.y);this.ground=true}else if(this.p.y>fl+.3)this.ground=false;
  if(foe&&G.kind=='battle'){let a=Math.atan2(foe.p.x-this.p.x,foe.p.z-this.p.z)-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));this.yaw+=a*Math.min(1,9*dt)}else if(ml>.1){let a=Math.atan2(I.mx,I.mz)-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));this.yaw+=a*Math.min(1,9*dt)}
  if(!this.guard)for(const w in GUN)if(this.R.guns[w]&&(I.use[w]||foe))this.fire(w,foe,dt,go(w));
  this.swing=Math.max(0,this.swing-dt*3.200);this.aim=Math.max(0,this.aim-dt*2);const hs=Math.hypot(this.v.x,this.v.z);this.walk+=((this.ground?clamp(hs/6,0,1):0)-this.walk)*Math.min(1,10*dt);this.fly+=((this.ground?0:1)-this.fly)*Math.min(1,7*dt);
  this.R.drop=(this.R.drop||0)+((this.dropTo||0)-(this.R.drop||0))*Math.min(1,6*dt);
  pose(this.R,{t:this.t,walk:this.walk,fly:this.fly,swing:this.swing,aim:this.aim,dance:this.dance||0,dt});
  this.o.position.copy(this.p);this.o.rotation.y=this.yaw;
  if(wantFly)for(const j of this.R.jets)if(!this.lost.has(j.userData.i)&&Math.random()<dt*40)G.puff(j.localToWorld(V(this.b.parts[j.userData.i].t=='jet'?pick([-.5,.5]):0,-.2,0)),.45,pick(['#ffb11a','#ff6a13','#fff2b0']),V(0,-9,0))}
 ai(dt,foe){const I=this.in,G=this.G;if((this.think-=dt)<=0){this.think=rnd(.25,.6);this.side=Math.random()<.25?-(this.side||1):this.side||1;this.mood=Math.random()}
  const d=foe.p.clone().sub(this.p),dy=d.y;d.y=0;const L=d.length();d.normalize();const far=['blaster','laser','rocket','cannon'].some(k=>this.can(k)),near=['sword','saw','glove','fist'].some(k=>this.can(k));
  let want=this.brain=='near'?(near||!far?this.r+foe.r+1:9):this.brain=='sky'?15:21;if(!far)want=this.r+foe.r+1;
  const s=clamp((L-want)/4,-1,1),q=.75*this.side*(L<want*2?1:.3);I.mx=d.x*s-d.z*q;I.mz=d.z*s+d.x*q;
  if(Math.hypot(this.p.x,this.p.z)>G.size*.8){I.mx-=this.p.x*.04;I.mz-=this.p.z*.04}
  const U=I.use={};const threat=G.shots.some(x=>x.by!=this&&x.p.distanceTo(this.mid())<9)||(L<this.r+foe.r+4&&foe.swing>.4)||foe.beam.visible;
  if(threat&&this.can('shield')&&this.en>25&&this.mood<.7){U.shield=1;return}
  U.jump=(this.bump>0||threat&&this.mood<.3)&&this.ground;
  if(this.can('jet')){this.up=this.up?this.en>12:this.en>75;if(this.up&&(this.brain=='sky'||this.bump>0||this.p.y<foe.p.y-3||this.mood<.1)&&this.p.y<11)U.jet=1}
  if(this.can('heal')&&this.hp<this.max*.6&&this.en>40)U.heal=1;if(this.can('dash')&&(threat||near&&L>12)&&this.mood<.35)U.dash=1;if(this.can('magnet')&&near&&L>8&&this.mood>.6)U.magnet=1;
  if(near&&L<this.r+foe.r+3.800&&Math.abs(dy)<this.h)for(const k of['sword','saw','glove','fist'])U[k]=1;
  if(far&&L<42&&(this.en>30||this.mood>.6)){U.blaster=1;if(this.mood>.35)U.rocket=U.cannon=1;if(L<34&&this.mood<.65&&this.en>20)U.laser=1}}
 gone(){this.G.scene.remove(this.o,this.beam)}}

class Game{constructor(kind){this.kind=kind;this.scene=new THREE.Scene();sky(this.scene);this.scene.fog=new THREE.Fog('#9fdcf6',90,190);this.blocks=[];this.shots=[];this.bits=[];this.puffs=[];this.bots=[];this.gold=[];this.shake=0;this.time=0;this.cy=0;this.keys={};this.stick=V();this.btn={};this.look=0;this.size=kind=='battle'?30:52;this.sun=light(this.scene,kind=='battle'?40:46);
  const s=this.size*2;plate(this.scene,s,s,kind=='battle'?'#e8b04a':'#239845');const g=new THREE.Mesh(new THREE.CircleGeometry(185,40),std(kind=='battle'?'#1a7fc4':'#2f9fd8',{roughness:.6}));g.rotation.x=-Math.PI/2;g.position.y=-3;this.scene.add(g);
  const base=new THREE.Mesh(new THREE.BoxGeometry(s,3,s),std(kind=='battle'?'#c9862a':'#8a5a2c'));base.position.y=-1.910;this.scene.add(base);kind=='battle'?this.arena():this.town()}
 put(w,h,d,c,x,y,z,o={}){const m=blockMesh(w,h,d,c);m.position.set(x,y*U,z);this.scene.add(m);const b={m,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:y*U,y1:(y+h)*U,hp:o.hp??14,solid:o.solid,w,h,d,c};this.blocks.push(b);return b}
 arena(){const n=this.size,c=['red','yellow','blue','white'];for(let i=-n+2;i<n;i+=4)for(const s of[-1,1]){const k=(i+n>>2)%4;for(const[x,z,w,d]of[[i,s*(n+1),4,2],[s*(n+1),i,2,4]]){for(let y=0;y<2;y++){const m=blockMesh(w,6,d,c[(k+y)%4]);m.position.set(x,y*2.400,z);this.scene.add(m)}if((k+s+4)%2){const f=partMesh(pick(['d22','r22','c11']),pick(Object.keys(COL).slice(0,6)));f.position.set(x,4.800,z);this.scene.add(f)}}}
  for(const[x,z]of[[0,0],[-13,9],[13,-9],[-13,-11],[13,11]]){const t=x?3:4;for(let y=0;y<t;y++)for(const o of[-2,2])this.put(4,3,2,pick(['gray','white','orange']),x+o+(y%2?.0:0),y*3,z)}}
 town(){const n=this.size;let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647,used=[[0,0,9]];
  const place=(R)=>{for(let k=0;k<60;k++){const x=Math.round((r()*2-1)*(n-8)/2)*2,z=Math.round((r()*2-1)*(n-8)/2)*2;if(used.every(u=>Math.hypot(u[0]-x,u[1]-z)>u[2]+R)){used.push([x,z,R]);return[x,z]}}return null};
  for(let i=0;i<7;i++){const p=place(8);if(!p)continue;const[x,z]=p,c=['red','blue','yellow','white','orange','purple','cyan'][i],f=[5,3,8,4,6,3,10][i];for(let y=0;y<f;y++){for(const a of[-2,2])for(const b of[-2,2])this.put(4,3,4,y%3==2?'white':c,x+a,y*3,z+b)}for(const a of[-2,2])this.put(4,1,8,'black',x+a,f*3,z);this.star(x,(f*3+1)*U,z)}
  for(let i=0;i<20;i++){const p=place(4);if(!p)continue;const[x,z]=p,h=2+(r()*3|0);for(let y=0;y<h;y++)this.put(2,3,2,'orange',x,y*3,z,{hp:10});this.put(6,3,6,'green',x,h*3,z,{hp:8});this.put(4,3,4,'lime',x,h*3+3,z,{hp:8});if(i%5==0)this.star(x,(h*3+6)*U,z)}
  for(let i=0;i<9;i++){const p=place(5);if(!p)continue;const[x,z]=p,c=pick(['red','yellow','blue']);for(let y=0;y<4;y++)for(let k=0;k<4-y;k++)this.put(2,3,2,(k+y)%2?c:'white',x-3+y+k*2,y*3,z,{hp:6});if(i%3==0)this.star(x,0,z+4)}
  this.total=this.gold.length}
 star(x,y,z){const m=blockMesh(2,3,2,'yellow');m.material=mat('gold');m.position.set(x,y+1.200,z);const h=new THREE.Mesh(puffG,new THREE.MeshBasicMaterial({color:'#fff3a0',transparent:true,opacity:.16,depthWrite:false}));h.scale.setScalar(1.900);h.position.y=.6;m.add(h);this.scene.add(m);this.gold.push({m,x,y,z,b:y+1.200})}
 foes(a,b){return this.kind=='battle'}
 rayBlock(o,d,len){let r=null;for(const b of this.blocks){const h=boxRay(o,d,b);if(h&&h.t<len&&(!r||h.t<r.t))r={t:h.t,b}}return r}
 hitBlock(b,d,from){b.hp-=d;if(b.hp>0)return;const i=this.blocks.indexOf(b);if(i<0)return;this.blocks.splice(i,1);snd('off');this.toss(b.m,from||b.m.position.clone().add(V(rnd(-1,1),-1,rnd(-1,1))),.8);
  /* bricks with nothing left under them fall too */
  for(const u of[...this.blocks])if(u.y0>.1&&u.y0>=b.y1-.05&&!this.blocks.some(o=>o!=u&&Math.abs(o.y1-u.y0)<.05&&ov(o.x0,o.x1,u.x0,u.x1)>.1&&ov(o.z0,o.z1,u.z0,u.z1)>.1))this.hitBlock(u,99,b.m.position);
  for(const g of this.gold)if(g.y>.1&&!this.blocks.some(o=>Math.abs(o.y1-g.y)<.1&&g.x>o.x0-.5&&g.x<o.x1+.5&&g.z>o.z0-.5&&g.z<o.z1+.5))g.y=0}
 toss(m,from,pow=1){const w=m.getWorldPosition(V()),q=m.getWorldQuaternion(new THREE.Quaternion()),d=w.clone().sub(from);d.y=Math.abs(d.y)*.5;d.normalize().multiplyScalar(rnd(4,9)*pow);d.y+=rnd(5,10)*Math.sqrt(pow);this.scene.add(m);m.position.copy(w);m.quaternion.copy(q);this.bits.push({m,v:d,s:V(rnd(-7,7),rnd(-7,7),rnd(-7,7)),t:0});while(this.bits.length>170)this.scene.remove(this.bits.shift().m)}
 puff(p,s,c,v){const m=new THREE.Mesh(puffG,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,depthWrite:false}));m.position.copy(p);this.scene.add(m);this.puffs.push({m,s,t:0,v})}
 shoot(by,m,p,d,sp,dmg,o){m.position.copy(p);m.lookAt(p.clone().add(d));this.scene.add(m);this.shots.push({by,m,p:p.clone(),v:d.multiplyScalar(sp),sp,dmg,o,life:o.life})}
 boom(x){this.scene.remove(x.m);x.dead=true;if(x.o.rocket){this.puff(x.p,2.600,'#ffb11a');this.puff(x.p,1.600,'#fff2b0');snd('boom');this.shake=Math.max(this.shake,.4);for(const b of[...this.blocks]){const c=V(clamp(x.p.x,b.x0,b.x1),clamp(x.p.y,b.y0,b.y1),clamp(x.p.z,b.z0,b.z1));if(c.distanceTo(x.p)<2.600)this.hitBlock(b,30,x.p)}}else this.puff(x.p,.6,SHOT[x.o.shot||'ball'])}
 step(dt){this.time+=dt;
  for(const x of this.shots){x.life-=dt;const f=x.o.foe||x.o.homing;if(f&&!f.dead){const to=(f.mid?f.mid():f).clone().sub(x.p).normalize().multiplyScalar(x.sp);x.v.lerp(to,Math.min(1,(x.o.lob?3.600:x.o.rocket?2.200:1.500)*dt)).setLength(x.sp)}
   const n=Math.ceil(x.sp*dt/.5);for(let i=0;i<n&&!x.dead;i++){x.p.addScaledVector(x.v,dt/n);if(x.p.y<0||x.life<0){this.boom(x);break}for(const b of this.bots)if(b!=x.by&&!b.dead&&this.foes(x.by,b)&&Math.hypot(x.p.x-b.p.x,x.p.z-b.p.z)<b.r+.5&&x.p.y>b.p.y-.3&&x.p.y<b.p.y+b.h+.3){this.boom(x);b.hurt(x.dmg,x.p.clone(),{...x.o,kick:x.o.rocket?9:0});break}
    if(!x.dead)for(const b of this.blocks)if(x.p.x>b.x0&&x.p.x<b.x1&&x.p.z>b.z0&&x.p.z<b.z1&&x.p.y>b.y0&&x.p.y<b.y1){this.boom(x);this.hitBlock(b,x.dmg*1.600,x.p);break}}
   x.m.position.copy(x.p);x.m.lookAt(x.p.clone().add(x.v));if(x.o.rocket&&Math.random()<dt*45)this.puff(x.p.clone(),.4,'#ffffff')}
  this.shots=this.shots.filter(x=>!x.dead);
  for(const b of this.bits){b.t+=dt;if(b.rest){if(b.t>9){b.m.scale.multiplyScalar(1-dt*3);if(b.t>10.500){this.scene.remove(b.m);b.end=1}}continue}b.v.y-=30*dt;b.m.position.addScaledVector(b.v,dt);b.m.rotation.x+=b.s.x*dt;b.m.rotation.y+=b.s.y*dt;b.m.rotation.z+=b.s.z*dt;if(b.m.position.y<.35){b.m.position.y=.35;if(Math.abs(b.v.y)<4){b.rest=1;b.m.rotation.x=b.m.rotation.z=0;b.m.position.y=.2}else{b.v.y*=-.42;b.v.x*=.6;b.v.z*=.6;b.s.multiplyScalar(.5)}}}
  this.bits=this.bits.filter(b=>!b.end);
  for(const p of this.puffs){p.t+=dt*3;if(p.v)p.m.position.addScaledVector(p.v,dt);const k=p.t;p.m.scale.setScalar(p.s*(.35+k*.65));p.m.material.opacity=.9*(1-k);if(k>=1){this.scene.remove(p.m);p.m.material.dispose()}}this.puffs=this.puffs.filter(p=>p.t<1);
  for(const g of this.gold){g.m.rotation.y+=dt*1.800;g.b+=((g.y+1.200)-g.b)*Math.min(1,4*dt);g.m.position.y=g.b+Math.sin(this.time*3+g.x)*.2}
  this.shake=Math.max(0,this.shake-dt*2)}
 userInput(b,dt){const K=this.keys,s=this.stick;let x=s.x+(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),y=s.z+(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0);const f=V(Math.sin(this.cy),0,Math.cos(this.cy));b.in.mx=f.x*y-f.z*x;b.in.mz=f.z*y+f.x*x;b.in.use={...this.btn};const l=[...$('acts').children];l.forEach((e,i)=>{if(K[i+1])b.in.use[e.dataset.a]=1});if(K[' ']){if(b.can('jet'))b.in.use.jet=1;else b.in.use.jump=1}}
 down(e){this.dg={id:e.pointerId,x:e.clientX}}move(e){if(this.dg?.id==e.pointerId){this.look-=(e.clientX-this.dg.x)*.006;this.dg.x=e.clientX}}up(e){if(this.dg?.id==e.pointerId)this.dg=null}
 stop(){this.bots.forEach(b=>b.gone());this.end=true}}

const ACT={blaster:'Shoot',laser:'Laser',rocket:'Rocket',cannon:'Cannon',sword:'Sword',saw:'Saw',glove:'Punch',fist:'Punch',shield:'Shield',jet:'Fly',dash:'Zoom',magnet:'Magnet',heal:'Fix me',jump:'Jump'};
function actions(b){const l=Object.keys(ACT).filter(k=>k=='jump'||b.R.press.has(k));$('acts').innerHTML=l.map((k,i)=>`<button data-a="${k}" aria-label="${ACT[k]}" title="${ACT[k]}"><b>${i+1}</b>${ic(k=='fist'?'glove':k=='dash'?'speed':k)}</button>`).join('')}
const held=new Map;
$('acts').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||!PLAY)return;e.preventDefault();held.set(e.pointerId,b.dataset.a);PLAY.btn[b.dataset.a]=1;b.classList.add('on')});
const letGo=e=>{const a=held.get(e.pointerId);if(!a)return;held.delete(e.pointerId);if(![...held.values()].includes(a)){if(PLAY)delete PLAY.btn[a];$('acts').querySelector(`[data-a=${a}]`)?.classList.remove('on')}};addEventListener('pointerup',letGo);addEventListener('pointercancel',letGo);
{const s=$('stick'),k=s.firstElementChild;let id=null;const mv=e=>{const r=s.getBoundingClientRect(),m=r.width/2;let x=(e.clientX-r.left-m)/m,y=(e.clientY-r.top-m)/m;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}k.style.transform=`translate(${x*m*.62}px,${y*m*.62}px)`;PLAY?.stick.set(x,0,-y)};s.addEventListener('pointerdown',e=>{id=e.pointerId;s.setPointerCapture(id);mv(e)});s.addEventListener('pointermove',e=>{if(e.pointerId==id)mv(e)});const o=()=>{id=null;k.style.transform='';PLAY?.stick.set(0,0,0)};s.addEventListener('pointerup',o);s.addEventListener('pointercancel',o)}
addEventListener('keydown',e=>{if(PLAY&&!document.querySelector('dialog[open]')){PLAY.keys[e.key.toLowerCase()]=1;if(/^( |arrow)/i.test(e.key))e.preventDefault()}});addEventListener('keyup',e=>{if(PLAY)delete PLAY.keys[e.key.toLowerCase()]});addEventListener('blur',()=>{if(PLAY){PLAY.keys={};PLAY.btn={}}});

let foeI=-1,drive=true,round=null;
const BR=[['near','near','Get close'],['far','far','Stay back'],['sky','cloud','Go high']];
const meters=s=>[['heart',s.hp/290],['speed',s.speed/16],['blaster',s.power/5]].map(([i,v])=>`<div>${ic(i)}<u><i style="width:${clamp(v*100,4,100)}%"></i></u></div>`).join('');
const rivals=()=>{const l=everyone().filter(b=>b.id!=cur.id);return l.length?l:START};
function matchUp(){const l=rivals();if(foeI<0)foeI=Math.max(0,l.findIndex(b=>b.starter&&b.name!=cur.name));foeI=(foeI+l.length)%l.length;const f=l[foeI];$('vA').src=botPic(cur);$('vAn').textContent=cur.name;$('vAs').innerHTML=meters(understand(cur.parts).stats);$('vB').src=botPic(f);$('vBn').textContent=f.name;$('vBs').innerHTML=meters(understand(f.parts).stats);
 $('who').innerHTML=[[1,'stick','I drive'],[0,'eye','I watch']].map(([v,i,n])=>`<button data-v="${v}" aria-pressed="${drive==!!v}">${ic(i)}${n}</button>`).join('');$('brains').hidden=drive;$('brains').innerHTML=BR.filter(b=>b[0]!='sky'||understand(cur.parts).stats.fly).map(([k,i,n])=>`<button data-b="${k}" aria-pressed="${(cur.brain||'near')==k}">${ic(i)}${n}</button>`).join('');$('go').innerHTML=ic('fight')+'Fight!'}
$('vL').onclick=()=>{foeI--;matchUp()};$('vR').onclick=()=>{foeI++;matchUp()};
$('who').onclick=e=>{const b=e.target.closest('button');if(b){drive=b.dataset.v=='1';matchUp()}};$('brains').onclick=e=>{const b=e.target.closest('button');if(b){cur.brain=b.dataset.b;if(!cur.starter)changed();matchUp()}};
$('go').onclick=()=>{$('match').close();battle(rivals()[foeI])};
$('modes').innerHTML=`<button class="key" data-m="battle" aria-label="Battle">${ic('fight')}<span>Battle</span></button><button class="key" data-m="world" aria-label="Brick Town">${ic('world')}<span>Town</span></button>`;
$('modes').onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(!m)return;if(cur.parts.length<3)return say('Build a robot first!');{const n=understand(cur.parts).loose?.length;if(n)say(n+' loose brick'+(n>1?'s':'')+' will stay home')}if(m=='battle'){matchUp();$('match').showModal()}else town()};
function enter(m,g){PLAY?.stop();mode=m;PLAY=g;$('build').hidden=$('top').hidden=true;$('play').hidden=false;$('toast').hidden=true;cam.clearViewOffset();$('count').textContent='';$('bars').hidden=m!='battle';$('gold').hidden=m!='world'}
function leave(){const back=PLAY?.practice;PLAY?.stop();PLAY=null;mode='build';$('build').hidden=$('top').hidden=false;$('play').hidden=true;show();if(back&&tool=='power')powers()}
$('bQuit').onclick=leave;
/* target practice: a robot that stands still and never runs out */
const TARGET={id:'target',name:'Target',parts:cook({base:'legs',bodyWidth:4,bodyHeight:3,legHeight:1,bodyColor:'white',legColor:'red',footColor:'white',armColor:'red',shoulderColor:'red',headColor:'white',armLength:2,top:'plate'})};
function practice(){const d=drive;drive=true;battle(TARGET);drive=d;PLAY.practice=true;PLAY.wait=0}
function battle(f){const G=new Game('battle');enter('battle',G);const a=new Bot(G,clone(cur),0,-19,0),b=new Bot(G,clone(f),0,19,Math.PI);G.bots=[a,b];G.me=drive?a:null;round=f;$('i0').src=botPic(cur);$('i1').src=botPic(f);$('n0').textContent=cur.name;$('n1').textContent=f.name;actions(a);$('stick').hidden=$('acts').hidden=!drive;
 G.acts=x=>{if(x==a)for(const e of $('acts').children)if(e.dataset.a!='jump')e.classList.toggle('gone',!a.can(e.dataset.a))};
 G.fell=x=>{if(G.over)return;G.over=true;const w=x==a?b:a;w.dance=1;w.in={mx:0,mz:0,use:{}};G.winner=w;snd('win');setTimeout(()=>{if(PLAY!=G)return;$('wImg').src=botPic(w.b);$('wName').textContent=w.b.name+' wins!';$('wBtns').innerHTML=`<button id="again">${ic('fight')}Again</button><button id="fix">${ic('brick')}Make it better</button>`;$('again').onclick=()=>{$('end').close();battle(round)};$('fix').onclick=()=>{$('end').close()};$('end').showModal()},3200)};
 G.wait=3}
$('end').addEventListener('close',()=>{if(PLAY?.over)leave()});
$('end').addEventListener('click',e=>{if(e.target.closest('#again'))e.stopPropagation()});
function town(){const G=new Game('world');enter('world',G);const a=new Bot(G,clone(cur),0,0,0);G.me=a;G.bots=[a];everyone().filter(b=>b.id!=cur.id).slice(0,4).forEach((b,i)=>{const t=i*1.570+.7,n=new Bot(G,clone(b),Math.sin(t)*14,Math.cos(t)*14,t);n.goal=V();n.gt=0;G.bots.push(n)});actions(a);$('stick').hidden=$('acts').hidden=false;G.wait=0;goldN(G)}
function goldN(G){$('gold').innerHTML=ic('gold')+`${G.total-G.gold.length} / ${G.total}`}

/* ---------- each frame ---------- */
const camP=V(0,10,-20),camT=V();
function playFrame(G,dt){
 if(G.wait>0){const n=Math.ceil(G.wait);if($('count').textContent!=n){$('count').textContent=n;snd('beep')}G.wait-=dt;if(G.wait<=0){$('count').textContent='';snd('win')}}
 const live=!(G.wait>0),[a,b]=G.bots;
 for(const x of G.bots){if(x.dead)continue;let foe=null;
  if(G.kind=='battle'){foe=x==a?b:a;if(foe.dead)foe=null;if(live&&!G.over){if(x==G.me)G.userInput(x,dt);else if(foe&&!G.practice)x.ai(dt,foe);if(G.practice&&x!=G.me){x.hp=Math.max(x.hp,x.max*.7);x.in={mx:0,mz:0,use:{}}}}else x.in={mx:0,mz:0,use:{}}}
  else if(x==G.me){G.userInput(x,dt);let s=1e9;const f=x.fwd(),m=x.mid();for(const q of G.blocks){const c=V((q.x0+q.x1)/2,(q.y0+q.y1)/2,(q.z0+q.z1)/2),d=c.clone().sub(m),l=d.length();if(l>30||l<1)continue;const k=d.normalize().dot(f);if(k<.8)continue;const v=l*(2.200-k*1.400)+Math.abs(c.y-m.y)*.4;if(v<s){s=v;foe=c}}}
  else{x.gt-=dt;if(x.gt<0||x.p.distanceTo(x.goal)<3){x.gt=rnd(3,8);x.goal.set(rnd(-40,40),0,rnd(-40,40));x.rest=Math.random()<.3}const d=x.goal.clone().sub(x.p).setY(0).normalize().multiplyScalar(x.rest?0:.6);x.in={mx:d.x,mz:d.z,use:{jump:x.bump>0&&Math.random()<.05,jet:x.up=x.can('jet')&&(x.up?x.en>15:x.en>98&&Math.random()<.01)}}}
  x.update(dt,foe)}
 for(let i=0;i<G.bots.length;i++)for(let j=i+1;j<G.bots.length;j++){const p=G.bots[i],q=G.bots[j];if(p.dead||q.dead||Math.abs(p.p.y-q.p.y)>Math.min(p.h,q.h))continue;const d=q.p.clone().sub(p.p).setY(0),l=d.length()||.01,m=(p.r+q.r)-l;if(m>0){d.multiplyScalar(m/2/l);p.p.sub(d);q.p.add(d)}}
 G.step(dt);
 if(G.kind=='world'){const m=G.me;for(const g of[...G.gold])if(Math.hypot(g.x-m.p.x,g.z-m.p.z)<m.r+1.500&&g.b>m.p.y-1.500&&g.b<m.p.y+m.h+1){G.scene.remove(g.m);G.gold.splice(G.gold.indexOf(g),1);G.puff(V(g.x,g.b,g.z),2,'#ffe45c');snd('gold');goldN(G);if(!G.gold.length){snd('win');say('You found every gold brick!');m.dance=1;setTimeout(()=>m.dance=0,4000)}}
  let d=m.yaw-G.cy;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.hypot(m.v.x,m.v.z)>2&&Math.abs(d)<2.300)G.cy+=d*Math.min(1,1.100*dt);G.cy+=G.look;G.look=0;const f=V(Math.sin(G.cy),0,Math.cos(G.cy)),k=13+m.h*1.300;camP.lerp(m.p.clone().addScaledVector(f,-k).add(V(0,m.h*1.150+4,0)),Math.min(1,6*dt));camT.lerp(m.p.clone().addScaledVector(f,5).add(V(0,m.h*.6,0)),Math.min(1,9*dt));G.sun.position.copy(m.p).add(V(-14,30,20));G.sun.target.position.copy(m.p)}
 else{const w=G.winner,A=w?w.p:a.p,B=w?w.p:b.p;
  if(w){const t=G.time*.5;camP.lerp(A.clone().add(V(Math.sin(t)*13,w.h*.7+3,Math.cos(t)*13)),Math.min(1,2*dt));camT.lerp(A.clone().add(V(0,w.h*.5,0)),Math.min(1,4*dt))}
  else{const d=B.clone().sub(A).setY(0),L=d.length();let y=Math.atan2(d.x,d.z)-G.cy;y=Math.atan2(Math.sin(y),Math.cos(y));G.cy+=clamp(y*Math.min(1,3.500*dt),-2.200*dt,2.200*dt);const f=V(Math.sin(G.cy),0,Math.cos(G.cy)),s=V(-f.z,0,f.x);
   if(G.me){const k=11+a.h*1.100;camP.lerp(A.clone().addScaledVector(f,-k).addScaledVector(s,6).add(V(0,a.h+4.500,0)),Math.min(1,6*dt));camT.lerp(A.clone().lerp(B,.5).add(V(0,3,0)),Math.min(1,7*dt))}
   else{const M=A.clone().lerp(B,.5),k=16+L*.95+Math.max(a.h,b.h)*.6;camP.lerp(M.clone().addScaledVector(s,k*.9).add(V(0,k*.42,0)),Math.min(1,3*dt));camT.lerp(M.add(V(0,3,0)),Math.min(1,5*dt))}}
  for(const[i,x]of[[0,a],[1,b]]){$('h'+i).style.width=x.hp/x.max*100+'%';$('h'+i).style.background=x.hp/x.max<.3?'#ff5a4d':'';$('e'+i).style.width=x.en+'%'}}
 cam.fov=W<H?62:46;cam.updateProjectionMatrix();cam.position.copy(camP);if(G.shake)cam.position.add(V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(G.shake*.35));cam.lookAt(camT);R3.render(G.scene,cam)}
let last=performance.now(),T=0;
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.04,(n-last)/1000);last=n;T+=dt;
 if(PLAY){if(!$('end').open)playFrame(PLAY,dt);return}
 if(document.querySelector('dialog[open]'))return;
 if(awake>0){awake-=dt;const f=alive.stats.fly&&awake<2?Math.sin(clamp(awake/2,0,1)*Math.PI):0;pose(alive,{t:T,walk:f>.05?0:.9,fly:f,swing:(T*1.200)%1,dt});alive.root.position.y=alive.lo+f*4;body.visible=ghost.visible=false;if(awake<=0){awake=0}}
 if(!(awake>0)&&alive){WS.remove(alive.root);alive=null;body.visible=ghost.visible=true}
 wsCam();R3.render(WS,cam)}
{let id='';try{if(localStorage.bb_cap)id=localStorage.bb_last||'';localStorage.bb_cap=1}catch{}const b=bots.find(b=>b.id==id&&!b.gone&&b.parts.length)||START.find(s=>s.id==id)||START[0];tool='add';open(b);marks();trayFill();if(b.starter){awake=3;aliveOn()}
 $('match').addEventListener('close',()=>{});requestAnimationFrame(frame)}
window.studio={practice,rig,limbAt:t=>{const i=poser.parts.findIndex((p,i)=>p.t==t&&poser.segOf[i]),v=poser.mesh[i].localToWorld(V(0,.6,0)).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]},tool:chooseTool,orbit,get cur(){return cur},open,START,understand,cook,surprise,battle,town,get PLAY(){return PLAY},step:(dt,quick)=>{if(!quick)return playFrame(PLAY,dt);const r=R3.render;R3.render=()=>{};try{playFrame(PLAY,dt)}finally{R3.render=r}}};
</script></body></html>
