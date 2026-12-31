let last=performance.now(),T=0;
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.04,(n-last)/1000);last=n;T+=dt;
 if(PLAY){if(!$('end').open)playFrame(PLAY,dt);return}
 if(document.querySelector('dialog[open]'))return;
 if(awake>0){awake-=dt;const f=alive.stats.fly&&awake<2?Math.sin(clamp(awake/2,0,1)*Math.PI):0;pose(alive,{t:T,walk:f>.05?0:.9,fly:f,swing:(T*1.200)%1,dt});alive.root.position.y=alive.lo+f*4;body.visible=ghost.visible=false;if(awake<=0){awake=0}}
 if(!(awake>0)&&alive){WS.remove(alive.root);alive=null;body.visible=ghost.visible=true}
 wsCam();R3.render(WS,cam)}
{let id='';try{if(localStorage.bb_cap)id=localStorage.bb_last||'';localStorage.bb_cap=1}catch{}const b=bots.find(b=>b.id==id&&!b.gone&&b.parts.length)||START.find(s=>s.id==id)||START[0];tool='add';open(b);marks();trayFill();if(b.starter){awake=3;aliveOn()}
 $('match').addEventListener('close',()=>{});requestAnimationFrame(frame)}
window.studio={hold,pickPart:t=>{const p=cur.parts.find(p=>p.t==t);picked=[p];draw();powers()},brim:()=>{poser.root.updateMatrixWorld(true);const h=poser.hinges[0];return{q:h.quaternion.toArray().map(v=>+v.toFixed(3)),p:studio.scr(h.localToWorld(V(0,.1,1.8)))}},hunt:()=>PLAY.hunt&&[!!PLAY.hunt.o,!!PLAY.hunt.pr,!!PLAY.hunt.bl],scr:p=>{const v=p.clone().project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H,v.z]},info:()=>[R3.info.render.calls,R3.info.render.triangles],view:(a,b)=>{const f=playFrame;camP.set(...a);camT.set(...b);PLAY.viewAt=[a,b]},practice,startJob,cam,camP,rig,limbAt:t=>{const i=poser.parts.findIndex((p,i)=>p.t==t&&poser.segOf[i]),v=poser.mesh[i].localToWorld(V(0,.6,0)).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]},tool:chooseTool,orbit,get cur(){return cur},open,START,understand,cook,surprise,battle,town,get PLAY(){return PLAY},step:(dt,quick)=>{if(!quick)return playFrame(PLAY,dt);const r=R3.render;R3.render=()=>{};try{playFrame(PLAY,dt)}finally{R3.render=r}}};
</script></body></html>
