let foeI=-1,drive=true,round=null,arK='bricks',kd='duel';try{const o=JSON.parse(localStorage.bb_match||'{}');if(ARENAS[o.a])arK=o.a;if(KINDS[o.k])kd=o.k}catch{}
const BR=[['near','near','Get close'],['far','far','Stay back'],['sky','cloud','Go high']];
const meters=s=>[['heart',s.hp/290],['speed',s.speed/16],['blaster',s.power/5]].map(([i,v])=>`<div>${ic(i)}<u><i style="width:${clamp(v*100,4,100)}%"></i></u></div>`).join('');
const rivals=()=>{const l=everyone().filter(b=>b.id!=cur.id);return l.length?l:START};
const choice=(o,on)=>Object.entries(o).map(([k,[i,n]])=>`<button data-v="${k}" aria-pressed="${k==on}">${ic(i)}${n}</button>`).join('');
function matchUp(){const l=rivals();if(foeI<0)foeI=Math.max(0,l.findIndex(b=>b.starter&&b.name!=cur.name));foeI=(foeI+l.length)%l.length;const f=l[foeI];$('vA').src=botPic(cur);$('vAn').textContent=cur.name;$('vAs').innerHTML=meters(understand(cur.parts).stats);$('vB').src=botPic(f);$('vBn').textContent=f.name;$('vBs').innerHTML=meters(understand(f.parts).stats);$('kinds').innerHTML=choice(KINDS,kd);$('arenas').innerHTML=choice(ARENAS,arK);
 $('who').innerHTML=[[1,'stick','I drive'],[0,'eye','I watch']].map(([v,i,n])=>`<button data-v="${v}" aria-pressed="${drive==!!v}">${ic(i)}${n}</button>`).join('');$('brains').hidden=drive;$('brains').innerHTML=BR.filter(b=>b[0]!='sky'||understand(cur.parts).stats.fly).map(([k,i,n])=>`<button data-b="${k}" aria-pressed="${(cur.brain||'near')==k}">${ic(i)}${n}</button>`).join('');$('go').innerHTML=ic('fight')+'Fight!'}
$('vL').onclick=()=>{foeI--;matchUp()};$('vR').onclick=()=>{foeI++;matchUp()};
const pickOf=(id,f)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b){f(b.dataset.v);try{localStorage.bb_match=JSON.stringify({a:arK,k:kd})}catch{}snd('snap');matchUp()}};pickOf('kinds',v=>kd=v);pickOf('arenas',v=>arK=v);pickOf('who',v=>drive=v=='1');
$('brains').onclick=e=>{const b=e.target.closest('button');if(b){cur.brain=b.dataset.b;if(!cur.starter)changed();matchUp()}};
$('go').onclick=()=>{$('match').close();battle(rivals()[foeI])};
$('modes').innerHTML=`<button class="key" data-m="battle" aria-label="Battle">${ic('fight')}<span>Battle</span></button><button class="key" data-m="world" aria-label="City">${ic('city')}<span>City</span></button>`;
$('modes').onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(!m)return;if(cur.parts.length<3)return say('Build a robot first!');{const n=understand(cur.parts).loose?.length;if(n)say(n+' loose brick'+(n>1?'s':'')+' will stay home')}if(m=='battle'){matchUp();$('match').showModal()}else town()};
let taught=0;try{taught=+localStorage.bb_tap||0}catch{}
function teach(){if(taught>2)return;taught++;try{localStorage.bb_tap=taught}catch{}setTimeout(()=>{if(PLAY?.me)say('Tap an enemy to attack it. Slide to look around.')},3600)}
function enter(m,g){PLAY?.stop();mode=m;PLAY=g;$('build').hidden=$('top').hidden=true;$('play').hidden=false;$('toast').hidden=true;cam.clearViewOffset();$('count').textContent=$('pop').textContent='';$('bars').hidden=m!='battle';$('gold').hidden=$('map').hidden=m!='world';$('job').hidden=$('arrow').hidden=true}
function leave(){const back=PLAY?.practice;PLAY?.stop();PLAY=null;mode='build';$('build').hidden=$('top').hidden=false;$('play').hidden=true;show();if(back&&tool=='power')powers()}
$('bQuit').onclick=leave;
/* target practice: a robot that stands still and never runs out */
const TARGET={id:'target',name:'Target',parts:cook({base:'legs',bodyWidth:4,bodyHeight:3,legHeight:1,bodyColor:'white',legColor:'red',footColor:'white',armColor:'red',shoulderColor:'red',headColor:'white',armLength:2,top:'plate'})};
function practice(){const d=drive;drive=true;battle(TARGET,'duel','bricks');drive=d;PLAY.practice=true;PLAY.wait=0}
function battle(f,k=kd,ar=arK){const G=new Game('battle');arena(G,ar);enter('battle',G);round=f;const n=G.size-9,more=everyone().filter(b=>b.id!=cur.id&&b.id!=f.id).sort(()=>Math.random()-.5);
 const add=(b,x,z,o)=>{const q=new Bot(G,clone(b),x,z,Math.atan2(-x,-z),null,o);G.bots.push(q);return q},sz=ar=='lava'?26:n;
 const a=add(cur,k=='team'?-6:k=='giant'?-5:0,-sz,{team:0});
 if(k=='duel')add(f,0,sz,{team:1});
 if(k=='team'){add(more[0]||f,6,-sz,{team:0});add(f,-6,sz,{team:1});add(more[1]||START[3],6,sz,{team:1})}
 if(k=='all'){add(f,0,sz,{team:1});add(more[0]||f,-sz,ar=='lava'?14:3,{team:2});add(more[1]||f,sz,ar=='lava'?-14:-3,{team:3})}
 if(k=='giant'){add(more[0]||START[1],5,-sz,{team:0});add(f,0,sz,{team:1,scale:2.100,hp:1.800})}
 G.me=drive?a:null;G.my=a;$('i0').src=botPic(cur);$('i1').src=botPic(f);$('n0').textContent=cur.name;actions(a);$('stick').hidden=$('acts').hidden=!drive;
 G.acts=x=>{if(x==a)for(const e of $('acts').children)if(!['jump','dodge'].includes(e.dataset.a))e.classList.toggle('gone',!a.can(e.dataset.a))};
 G.fell=x=>{if(G.over)return;G.slow=.9;const T=new Set(G.bots.filter(b=>!b.dead).map(b=>b.team));if(x==G.me&&T.size>1&&T.has(0)){$('stick').hidden=$('acts').hidden=true}if(T.size>1&&!(k=='all'&&x==G.me&&0)){if(x!=a)pop('Down!');if(x==G.me)$('stick').hidden=$('acts').hidden=true;return}
  G.over=true;const l=G.bots.filter(b=>!b.dead);for(const w of l){w.dance=1;w.in={mx:0,mz:0,use:{}}}const w=l.includes(a)?a:l[0]||a;G.winner=w;$('stick').hidden=$('acts').hidden=true;snd('win');setTimeout(()=>{if(PLAY!=G)return;$('wImg').src=botPic(w.b);$('wName').textContent=(l.length>1?l.map(b=>b.b.name).join(' and ')+' win!':w.b.name+' wins!');$('wBtns').innerHTML=`<button id="again">${ic('fight')}Again</button><button id="fix">${ic('brick')}Make it better</button>`;$('again').onclick=()=>{G.over=false;$('end').close();battle(round)};$('fix').onclick=()=>$('end').close();$('end').showModal()},3200)};
 G.wait=3;if(drive)teach()}
$('end').addEventListener('close',()=>{if(PLAY?.over)leave()});
function town(){const G=new Game('city');$('count').textContent='';buildCity(G);enter('world',G);const mk=(x,z)=>{const a=new Bot(G,clone(cur),x,z,0,null,{team:0});a.boost=1.450;a.p.y=.1;return a};const a=G.me=mk(road(3),road(3)+PIT/2);G.bots=[a];G.fuel=4;G.done=0;G.rest=5;G.tick=dt=>cityTick(G,dt);G.cy=0;
 everyone().filter(b=>b.id!=cur.id).slice(0,2).forEach((b,i)=>{const n=new Bot(G,clone(b),road(3+i),road(4)+8,0,null,{team:9});n.goal=V(road(3),0,road(3));n.gt=0;G.bots.push(n)});
 G.foes=(p,q)=>p.team!=q.team&&p.team!=9&&q.team!=9;
 G.fell=x=>{if(x.team==1&&G.job){G.job.dead=(G.job.dead||0)+1;pay(G,x.p.clone(),x.boss?6:2);G.slow=.5}if(x==G.me){pop('Rebuilding!');setTimeout(()=>{if(PLAY!=G)return;const p=x.p.clone();x.gone();const n=mk(p.x,p.z);G.me=n;G.bots=[n,...G.bots.filter(b=>b!=x)];G.puff(n.mid(),6,'#ffffff');snd('snap');acts()},2600)}};
 const acts=()=>{actions(G.me);goldN(G)};G.acts=x=>{if(x==G.me)for(const e of $('acts').children)if(!['jump','mega','dodge'].includes(e.dataset.a))e.classList.toggle('gone',!x.can(e.dataset.a))};acts();$('stick').hidden=$('acts').hidden=false;G.wait=0;camP.copy(a.p).add(V(0,14,-26));camT.copy(a.p);pop('Welcome to your city!',2400);teach()}

/* ---------- each frame ---------- */
const camP=V(0,10,-20),camT=V();
/* which side the gun is on, so your own robot is never in the way of the shot */
const gunSide=b=>{if(b.sdT>b.t-1)return b.sdV;let v=0;for(const k in b.R.guns)if(!D[k]?.melee)for(const g of b.R.guns[k])if(!g.gone){const p=b.b.parts[g.i];v+=p.g?p.g.s*2:Math.sign(box(p).x0+box(p).x1)*1}b.sdT=b.t;return b.sdV=v>0?-1:1};
function playFrame(G,dt){if(G.slow>0){G.slow-=dt;dt*=.35}
 if(G.wait>0){const n=Math.ceil(G.wait);if($('count').textContent!=n){$('count').textContent=n;snd('beep')}G.wait-=dt;if(G.wait<=0){$('count').textContent='';snd('win')}}
 const live=!(G.wait>0),city=G.kind=='city';
 for(const x of G.bots){if(x.dead)continue;let foe=null;
  if(!city){foe=G.enemy(x);if(live&&!G.over){if(x==G.me){G.userInput(x,dt);if(G.atk){foe=G.atk;if(foe.p)x.tgt=foe}}else if(foe&&!G.practice)x.ai(dt,foe);if(G.practice&&x!=G.me){x.hp=Math.max(x.hp,x.max*.7);x.in={mx:0,mz:0,use:{}}}}else x.in={mx:0,mz:0,use:{}}}
  else if(x==G.me){G.userInput(x,dt);let s=46;const m=x.mid(),f=x.fwd();for(const o of G.bots)if(o.team==1&&!o.dead&&o.p.y<30){const l=o.p.distanceTo(x.p);if(l<s){s=l;foe=o}}if(G.atk)foe=G.atk;if(!foe){s=1e9;const see=(c,b)=>{const d=c.clone().sub(m),l=d.length();if(l>34||l<1)return;const k=d.normalize().dot(f);if(k<.75)return;const v=l*(2.200-k*1.400)*b+Math.abs(c.y-m.y)*.4;if(v<s){s=v;foe=c}};for(const c of G.cars)see(c.p.clone().setY(1.500),1.200);for(const q of G.near(x.p.x+f.x*14,x.p.z+f.z*14,14))if(!q.solid)see(V((q.x0+q.x1)/2,(q.y0+q.y1)/2,(q.z0+q.z1)/2),1)}}
  else if(x.team==1){if(x.p.y>3&&x.pod)x.in={mx:0,mz:0,use:{}};else if(!G.me.dead){const far=x.p.distanceTo(G.me.p);x.calm=far>45?true:far<30?false:x.calm;if(x.calm){x.gt=(x.gt||0)-dt;if(x.gt<0){x.gt=rnd(2,5);x.wa=Math.random()*6.283}x.in={mx:Math.sin(x.wa||0)*.35,mz:Math.cos(x.wa||0)*.35,use:{jump:x.bump>0}}}else{foe=G.me;x.ai(dt,foe);x.in.mx*=.8;x.in.mz*=.8}if(x.boss){x.in.use.jump=false;x.in.mx*=.6;x.in.mz*=.6}}}
  else{const g=G.job&&G.job.to&&G.bots.find(b=>b.team==1&&!b.dead);x.gt-=dt;if(x.gt<0||Math.hypot(x.p.x-x.goal.x,x.p.z-x.goal.z)<3){x.gt=14;const n=[road(Math.round((x.p.x+CH)/PIT)+pick([-1,0,1])),road(Math.round((x.p.z+CH)/PIT)+pick([-1,0,1]))];x.goal.set(clamp(n[0],-CH,CH),0,clamp(n[1],-CH,CH))}const ex=x.goal.x-x.p.x,ez=x.goal.z-x.p.z,al=Math.abs(ex)>2&&(x.p.z-road(Math.round((x.p.z+CH)/PIT)))**2<9;x.in={mx:al?Math.sign(ex)*.6:0,mz:al?0:clamp(ez,-1,1)*.6||clamp(ex,-1,1)*0,use:{jump:x.bump>0}}}
  x.update(dt,foe)}
 for(let i=0;i<G.bots.length;i++)for(let j=i+1;j<G.bots.length;j++){const p=G.bots[i],q=G.bots[j];if(p.dead||q.dead||Math.abs(p.p.y-q.p.y)>Math.min(p.h,q.h))continue;const d=q.p.clone().sub(p.p).setY(0),l=d.length()||.01,m=(p.r+q.r)-l;if(m>0){const w=q.k/(p.k+q.k);d.multiplyScalar(m/l);p.p.addScaledVector(d,-w);q.p.addScaledVector(d,1-w)}}
 G.step(dt);if(PLAY!=G)return;
 if(city){const m=G.me;let d=m.yaw-G.cy;d=Math.atan2(Math.sin(d),Math.cos(d));G.still=(G.still??9)+dt;if(G.still>1.200&&Math.hypot(m.v.x,m.v.z)>2&&Math.abs(d)<2.300)G.cy+=d*Math.min(1,1.200*dt);G.cy+=G.look;G.look=0;const f=V(Math.sin(G.cy),0,Math.cos(G.cy)),k=13+m.h*1.300,up=m.h*1.300+6+G.tilt*k,sr=V(-f.z,0,f.x),sd=G.sd=(G.sd??0)+((G.atk||m.aim>0?gunSide(m):.45*gunSide(m))-(G.sd??0))*Math.min(1,2*dt),to=m.p.clone().addScaledVector(sr,sd*clamp((W/H)/1.250,.3,1)*(4.500+m.h*.3)).addScaledVector(f,-k*(1-Math.max(0,G.tilt)*.4)).add(V(0,Math.max(1.500,up),0)),o=m.p.clone().add(V(0,m.h*.8,0)),dir=to.clone().sub(o),L=dir.length();dir.normalize();
  /* keep buildings from getting between you and your robot */
  const hit=G.rayBlock(o,dir,L,true);if(hit&&hit.t<L-1&&hit.t>1){to.copy(o).addScaledVector(dir,Math.max(5,hit.t-1.200));to.y+=(1-hit.t/L)*4}camP.lerp(to,Math.min(1,7*dt));camT.lerp(m.p.clone().addScaledVector(sr,sd*2.500).addScaledVector(f,9).add(V(0,m.h*.65,0)),Math.min(1,10*dt))}
 else{const w=G.winner,me=G.me&&!G.me.dead?G.me:null,al=G.bots.filter(b=>!b.dead),A=w?w.p:(me||al[0]||G.my).p,foe=me?G.enemy(me):null,B=foe?foe.p:(al.find(b=>b.p!=A)||al[0]||G.my).p;
  if(w){const t=G.time*.5,r=11+w.h*.5;camP.lerp(A.clone().add(V(Math.sin(t)*r,w.h*.7+3,Math.cos(t)*r)),Math.min(1,2*dt));camT.lerp(A.clone().add(V(0,w.h*.5,0)),Math.min(1,4*dt))}
  else{const d=B.clone().sub(A).setY(0);let y=Math.atan2(d.x,d.z)-G.cy;y=Math.atan2(Math.sin(y),Math.cos(y));if(me||d.length()>1)G.cy+=clamp(y*Math.min(1,3.500*dt),-2.200*dt,2.200*dt);const f=V(Math.sin(G.cy),0,Math.cos(G.cy)),s=V(-f.z,0,f.x);
   if(me){G.sd=(G.sd??1)+(gunSide(me)-(G.sd??1))*Math.min(1,2.500*dt);const k=11+me.h*1.050,wd=clamp((W/H)/1.250,.3,1),S=G.sd*wd*(8+me.h*.45);camP.lerp(A.clone().addScaledVector(f,-k).addScaledVector(s,S).add(V(0,me.h*1.200+6.500,0)),Math.min(1,6*dt));camT.lerp(A.clone().lerp(B,.55).addScaledVector(s,G.sd*wd*2.500).add(V(0,2.500,0)),Math.min(1,7*dt))}
   else{const M=V();al.forEach(b=>M.add(b.p));M.divideScalar(al.length||1);const R=Math.max(6,...al.map(b=>b.p.distanceTo(M)+b.h*.4)),k=14+R*1.800,t=G.time*.12;camP.lerp(M.clone().add(V(Math.sin(t)*k*.9,k*.5,Math.cos(t)*k*.9)),Math.min(1,2.500*dt));camT.lerp(M.add(V(0,3,0)),Math.min(1,4*dt))}}
  const a=G.my,es=G.bots.filter(b=>b.team),T=[G.bots.filter(b=>!b.team),es];T.forEach((l,i)=>{const h=l.reduce((s,b)=>s+Math.max(0,b.hp),0)/(l.reduce((s,b)=>s+b.max,0)||1);$('h'+i).style.width=h*100+'%';$('h'+i).style.background=h<.3?'#ff5a4d':''});const e=foe||es.find(b=>!b.dead)||es[0];$('e0').style.width=a.en+'%';$('e1').style.width=e.en+'%';if(G.shown!=e){G.shown=e;$('i1').src=botPic(e.b);$('n1').textContent=e.b.name}}
 cam.fov=W<H?62:city?54:46;cam.updateProjectionMatrix();if(G.viewAt){camP.set(...G.viewAt[0]);camT.set(...G.viewAt[1]);G.viewAt=0}cam.position.copy(camP);if(G.shake)cam.position.add(V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(G.shake*.35));cam.lookAt(camT);if(!city)cam.position.y=Math.max(1,cam.position.y);R3.render(G.scene,cam)}
