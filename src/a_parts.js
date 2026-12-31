import * as THREE from 'three';
const $=i=>document.getElementById(i), V=(x,y,z)=>new THREE.Vector3(x,y,z), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- picture buttons ---------- */
const P={
dodge:'<path d="M4 17a8 8 0 1 1 13 2"/><path d="M21 15l-4 4.500-4.500-3.500"/><circle cx="12" cy="12" r="2.500" fill="currentColor"/>',bang:'<path d="M12 2l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2z" fill="currentColor" fill-opacity=".25"/>',reach:'<path d="M2 12h20M17 7l5 5-5 5M5 8v8"/>',
link:'<path d="M10 14a4 4 0 0 0 5.700 0l3.500-3.500a4 4 0 0 0-5.700-5.700L12 6.300M14 10a4 4 0 0 0-5.700 0l-3.500 3.500a4 4 0 0 0 5.700 5.700l1.500-1.500"/>',cut:'<path d="M10 14l-3 3a3.600 3.600 0 0 1-5-5l3-3M14 10l3-3a3.600 3.600 0 0 1 5 5l-3 3M9 3v3M4 5l2 2M15 21v-3M20 19l-2-2"/>',
gunall:'<path d="M2 9h13v5H2zM15 10h7v3h-7zM5 14l-1 6h4l1-6M6 9V6h5v3" fill="#ff9d3b"/>',gunone:'<path d="M2 9h13v5H2zM5 14l-1 6h4l1-6M6 9V6h5v3" opacity=".35"/><path d="M15 10h7v3h-7z" fill="#ffcd1c"/>',
handL:'<rect x="6" y="3" width="7" height="6" rx="1"/><path d="M6 11h7v7H6zM7.500 18v3M11.500 18v3M4 12v5M13 12.500h5"/><path d="M17 10h5v3.500h-3V16h-2z" fill="#e3262e"/>',handR:'<rect x="11" y="3" width="7" height="6" rx="1"/><path d="M11 11h7v7h-7zM12.500 18v3M16.500 18v3M20 12v5M11 12.500H6"/><path d="M7 10H2v3.500h3V16h2z" fill="#e3262e"/>',body:'<rect x="8.500" y="3" width="7" height="6" rx="1"/><path d="M7 11h10v7H7zM9 18v3M15 18v3M5 12v5M19 12v5"/><path d="M10 12.500h4v4h-4z" fill="#e3262e"/>',
grab:'<path d="M5 13V8M9 12V6M13 12V6M17 13V8M5 13c0 5 2 8 6 8s6-3 6-8"/><path d="M7 3h8v2H7z" fill="currentColor"/>',mega:'<path d="M12 2v5M9 5l3-3 3 3M4 22V12h16v10M9 22v-5h6v5" /><path d="M8 12V8h8v4" fill="currentColor" fill-opacity=".3"/>',
robot2:'<rect x="6" y="4" width="12" height="9" rx="1.500" fill="#e3262e"/><path d="M9 8h.01M15 8h.01" stroke="#fff" stroke-width="3"/><path d="M8 13v7M16 13v7M3 14l3-4M21 14l-3-4"/>',boss:'<path d="M4 9h16v12H4z" fill="#e3262e"/><path d="M7 9V4l3 3h4l3-3v5M8.500 13h.01M15.500 13h.01M8 17h8"/>',ring:'<circle cx="12" cy="12" r="9" stroke="#ffb400" stroke-width="4"/>',box:'<path d="M3 8l9-5 9 5v9l-9 5-9-5z" fill="#ffcd1c" fill-opacity=".6"/><path d="M3 8l9 5 9-5M12 13v9"/>',help:'<circle cx="12" cy="7" r="4" fill="#ffcd1c"/><path d="M6 21v-5a6 6 0 0 1 12 0v5M3 4l2 2M21 4l-2 2"/>',flag:'<path d="M5 22V3"/><path d="M5 4h13l-3 4.500L18 13H5z" fill="#1d9c4b"/>',
duel:'<circle cx="7" cy="12" r="4" fill="#36a9e8"/><circle cx="17" cy="12" r="4" fill="#e3262e"/>',team:'<circle cx="6" cy="7.500" r="3.200" fill="#36a9e8"/><circle cx="6" cy="16.500" r="3.200" fill="#36a9e8"/><circle cx="18" cy="7.500" r="3.200" fill="#e3262e"/><circle cx="18" cy="16.500" r="3.200" fill="#e3262e"/>',all:'<circle cx="12" cy="5" r="3.200" fill="#36a9e8"/><circle cx="5" cy="12" r="3.200" fill="#e3262e"/><circle cx="19" cy="12" r="3.200" fill="#ffcd1c"/><circle cx="12" cy="19" r="3.200" fill="#1d9c4b"/>',giant:'<circle cx="5" cy="18" r="2.600" fill="#36a9e8"/><circle cx="16" cy="12" r="7.500" fill="#e3262e"/>',
a_city:'<path d="M3 21V8h6v13M9 21V2h7v19M16 21V11h5v10" fill="#8fc1ee"/><path d="M12 5h1M12 9h1M12 13h1M6 11h.01M6 15h.01M18.500 14h.01"/>',a_forest:'<path d="M8 2 2 12h3l-3 5h12l-3-5h3z" fill="#3fb765"/><path d="M8 17v5"/><path d="m17 7 4 7h-2l3 4h-7" fill="#a5d11d"/><path d="M18 18v4"/>',a_sky:'<path d="M6 13a3.500 3.500 0 0 1 0-7 5 5 0 0 1 9.500.5A3.300 3.300 0 0 1 17 13z" fill="#d9f0ff"/><path d="M12 22v-6M9 19l3-3 3 3M5 21v-4M19 21v-4"/>',a_water:'<path d="M2 5c2.500-2 4.500 2 7 0s4.500 2 7 0 4.500 1 6 0" stroke="#1597dd"/><path d="M4 15c4-6 9-6 13 0-4 6-9 6-13 0z" fill="#ff9d3b"/><path d="m17 15 5-4v8z" fill="#ff9d3b"/><circle cx="8.500" cy="14" r=".8"/>',cup:'<path d="M7 3h10v7a5 5 0 0 1-10 0z" fill="#ffcd1c"/><path d="M7 5H3c0 4 2 5 4 5M17 5h4c0 4-2 5-4 5M12 15v4M7.500 21h9"/>',lock:'<path d="M5 11h14v10H5z" fill="#c9d0d8"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',bulb:'<path d="M12 2a7 7 0 0 0-4 12.500V17h8v-2.500A7 7 0 0 0 12 2z" fill="#ffe45c"/><path d="M9 20.500h6M10.500 22.800h3"/>',a_bricks:'<path d="M2 6h9v5H2zM13 6h9v5h-9zM2 13h5v5H2zM9 13h9v5H9z" fill="#ffb84a"/>',a_lava:'<path d="M2 21c3-3 4 0 7-2s4 1 7-1 3 1 6 0" stroke="#ff5a1f" stroke-width="3"/><path d="M5 15 10 4h4l5 11" fill="#5c636b"/><path d="M10 4c1 2 3 2 4 0" stroke="#ff5a1f"/>',a_moon:'<circle cx="12" cy="12" r="9" fill="#c9d0d8"/><circle cx="9" cy="9" r="2"/><circle cx="15" cy="14" r="2.500"/>',a_factory:'<path d="M3 21V10l5 4v-4l5 4V6h7v15z" fill="#a4acb4"/><path d="M12 18h5"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',city:'<path d="M3 21V10h6v11M9 21V3h7v18M16 21v-8h5v8M12 7h1M12 11h1M12 15h1M6 13h.01M6 17h.01M18.500 16h.01"/>',
magnet:'<path d="M5 3v9a7 7 0 0 0 14 0V3h-4v9a3 3 0 0 1-6 0V3zM5 7h4M15 7h4"/>',heal:'<path d="M14.500 5.500a4.500 4.500 0 0 0-6 5.500L3 16.500 7.500 21l5.500-5.500a4.500 4.500 0 0 0 5.500-6L15.500 12.500 12 12l-.5-3.500z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l4 2.500"/>',crack:'<path d="M12 2l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2z"/>',power:'<path d="m3 21 10-10" stroke-width="3.200"/><path d="M16 2l1.300 3.700L21 7l-3.700 1.300L16 12l-1.300-3.700L11 7l3.700-1.300zM6 3v4M4 5h4M20 15v4M18 17h4"/>',tap:'<path d="M9 11V5.500a1.600 1.600 0 0 1 3.200 0V11l5 1.500c1.500.5 2 1.500 1.800 3L18 21h-8l-4.500-6c-.8-1.500 1-2.500 2-1.500z"/><path d="M5 6a5.500 5.500 0 0 1 11 0"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/>',
garage:'<path d="M3 21V9l9-6 9 6v12"/><path d="M8 21v-8h8v8M10 16h.01M14 16h.01"/>',
undo:'<path d="M8 5 3 10l5 5"/><path d="M3 10h11a6 6 0 0 1 0 12h-3"/>',redo:'<path d="m16 5 5 5-5 5"/><path d="M21 10H10a6 6 0 0 0 0 12h3"/>',
sound:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="m17 9 5 6M22 9l-5 6"/>',
brick:'<path d="M3 9h18v11H3z" fill="currentColor" fill-opacity=".25"/><path d="M6 9V5h4v4M14 9V5h4v4"/>',
hand:'<path d="M8 12V5.5a1.6 1.6 0 0 1 3.2 0V11 4a1.6 1.6 0 0 1 3.2 0v7-5a1.6 1.6 0 0 1 3.2 0v9c0 4-2.5 6.500-6 6.500-3 0-4.600-1.500-6-4l-2-4c-.8-1.700 1-2.700 2.200-1.500z"/>',
paint:'<path d="M4 4h13v6H4zM17 7h3v6h-8v3"/><path d="M10 16h4v6h-4z" fill="currentColor"/>',
erase:'<path d="m8 20-5-5L14 4l7 7-9 9z"/><path d="m8.500 9.500 7 7M7 20h14"/>',
mirror:'<path d="M12 3v18" stroke-dasharray="2.500 3.500"/><path d="M9 7v10H3zM15 7v10h6z" fill="currentColor" fill-opacity=".3"/>',
turn:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20 3v5h-5"/>',
xray:'<circle cx="12" cy="5" r="2.500"/><path d="M12 8v7M6 9l6 1 6-1M12 15l-4 7M12 15l4 7"/>',
wake:'<path d="M7 4v16l13-8z" fill="currentColor"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="3.200"/>',
face:'<rect x="4" y="6" width="16" height="13" rx="2"/><path d="M12 6V2.500M9 11.500h.01M15 11.500h.01" stroke-width="3"/><path d="M9 16h6"/>',
wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500"/><path d="M12 3v5.500M12 15.500V21M3 12h5.500M15.500 12H21"/>',
blaster:'<path d="M2 8h15v5H10l-1.500 6H4l1.500-6H2z" fill="currentColor" fill-opacity=".25"/><path d="M19 7l3-2M20 10.500h2.500M19 14l3 2"/>',
cannon:'<path d="M8 21V9h8v12z" fill="currentColor" fill-opacity=".25"/><path d="M9 9V5h6v4M12 2v-.5M5 4 4 3M19 4l1-1"/>',laser:'<path d="M2 9h8v6H2z" fill="currentColor" fill-opacity=".3"/><path d="M10 12h12" stroke-width="3.500"/>',
rocket:'<path d="M6 18c0-7 5-13 13-14 0 8-6 13-13 14zM6 12l-4 1 3-5h4M12 18l-1 4 5-3v-4"/><circle cx="14" cy="9" r="1.500"/>',
sword:'<path d="M20 3 9 14l2 2L21 5.500zM6 12l6 6M8 16l-5 5"/>',saw:'<circle cx="12" cy="12" r="2"/><path d="m12 3 2 3 4-1-.5 4 3.500 2-3 2.500 1 4-4-.5-2 3.500-2.500-3-4 1 .5-4-3.500-2 3-2.500-1-4 4 .5z"/>',
glove:'<path d="M6 16V9a5 5 0 0 1 10 0c3-1 5 1 4 3.500L16 16z" fill="currentColor" fill-opacity=".25"/><path d="M6 19.500h10"/>',
shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9.500C8 20 4 17 4 12V6z" fill="currentColor" fill-opacity=".25"/>',
jet:'<path d="M5 4h5v10H5zM14 4h5v10h-5zM10 8h4"/><path d="M6 17l1.500 4L9 17M15 17l1.500 4L18 17" stroke="#f26b1d"/>',
wings:'<path d="M11 8C8 4 4 4 2 5c0 5 3 9 9 10zM13 8c3-4 7-4 9-3 0 5-3 9-9 10z" fill="currentColor" fill-opacity=".2"/>',
jump:'<path d="M12 14V3M7 8l5-5 5 5M6 18h12M8 21.500h8"/>',legs:'<path d="M8 3v13H4v4h7V3zM13 3v17h7v-4h-4V3"/>',arms:'<path d="M9 5H5v11M15 5h4v11M9 3h6v9H9z"/><path d="M3.500 16h3v4h-3zM17.500 16h3v4h-3z" fill="currentColor"/>',
heart:'<path d="M12 20C4 14 3 10.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 2-1 5.500-9 11.500z" fill="#e3262e" stroke="#e3262e"/>',
speed:'<path d="M13 2 5 13h6l-1 9 9-12h-6z" fill="currentColor" fill-opacity=".3"/>',core:'<path d="M12 2.500l2.500 6.500 6.500 3-6.500 3L12 21.500 9.500 15 3 12l6.500-3z" fill="#ffcd1c"/>',
aim:'<circle cx="12" cy="12" r="8"/><path d="M12 1.500V7M12 17v5.500M1.500 12H7M17 12h5.500"/>',
fight:'<path d="M20 3 8 15M4 3l12 12M5 13l6 6M19 13l-6 6M7 17l-4 4M17 17l4 4"/>',world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 6-6 12 0 18M12 3c6 6 6 12 0 18"/>',
elbow:'<path d="M5 3v7M9 3v7M5 14l9 6M8 11l9 6"/><circle cx="7" cy="12" r="2.800" fill="currentColor"/><circle cx="18" cy="20" r="2.200" fill="currentColor"/>',panel:'<path d="M5 3h7v18H5z" fill="currentColor" fill-opacity=".25"/><path d="M12 6h4v4h-4M12 14h4v4h-4"/>',
x:'<path d="M5 5l14 14M19 5 5 19" stroke-width="3"/>',back:'<path d="m14 5-7 7 7 7" stroke-width="3"/>',next:'<path d="m10 5 7 7-7 7" stroke-width="3"/>',plus:'<path d="M12 4v16M4 12h16" stroke-width="3.500"/>',
trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',stick:'<circle cx="12" cy="6" r="4" fill="currentColor"/><path d="M12 10v7M4 17h16v4H4z"/>',eye:'<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
near:'<path d="M2 12h7M6 8l4 4-4 4M22 12h-7M18 8l-4 4 4 4"/>',far:'<path d="M10 12H2M6 8l-4 4 4 4M14 12h8M18 8l4 4-4 4"/>',cloud:'<path d="M7 18a4 4 0 0 1 0-8 5.500 5.500 0 0 1 10.500 1A3.500 3.500 0 0 1 18 18z"/>',
ball:'<circle cx="12" cy="12" r="6" fill="#ffcd1c"/>',fire:'<path d="M12 2c1 5 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2.500-6 2 1 3 2 3 4C13 9 13 5 12 2z" fill="#ff8a1f" stroke="#d93d0b"/>',ice:'<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 4l3 2 3-2M9 20l3-2 3 2" stroke="#1597dd"/>',zap:'<path d="M13 2 5 13h6l-1 9 9-12h-6z" fill="#b45cff" stroke="#7a2fd0"/>',
gold:'<path d="M3 9h18v11H3z" fill="#ffcd1c"/><path d="M6 9V5h4v4M14 9V5h4v4" fill="#ffcd1c"/>',wand:'<path d="m4 20 11-11M17 3v4M15 5h4M20 11v3M18.500 12.500h3M9 3v3M7.500 4.500h3"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

/* ---------- brick shapes. One stud = 1 unit, one thin plate = U high, a brick = 3 plates ---------- */
const U=.4, G=.02;
let LOW=false;
class Shape3{constructor(){this.s={}}
 add(slot,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){g=g.index?g.toNonIndexed():g;g.applyMatrix4(new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1)));(this.s[slot]??=[]).push(g);return this}
 box(slot,w,h,d,x,y,z,rx,ry,rz){return this.add(slot,rbox(w,h,d),x,y,z,rx,ry,rz)}
 cyl(slot,r,h,x,y,z,ax='y',r2=r,n=18){if(LOW)n=Math.min(n,h<.25&&r<.35?7:9);return this.add(slot,new THREE.CylinderGeometry(r2,r,h,n),x,y,z,ax=='z'?Math.PI/2:0,0,ax=='x'?Math.PI/2:0)}
 ball(slot,r,x,y,z,a=Math.PI){return this.add(slot,new THREE.SphereGeometry(r,LOW?9:18,LOW?6:12,0,Math.PI*2,0,a),x,y,z)}
 prof(slot,pts,w){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(-p[0],p[1])));return this.add(slot,new THREE.ExtrudeGeometry(s,{depth:w-G*2,bevelEnabled:false}),-w/2+G,0,0,0,Math.PI/2,0)}
 studs(w,d,h,slot='main'){for(let i=0;i<w;i++)for(let j=0;j<d;j++)this.cyl(slot,.3,.2,i-w/2+.5,h*U+.09,j-d/2+.5);return this}
 done(){const o={};for(const k in this.s){const a=this.s[k];let n=0;a.forEach(g=>n+=g.attributes.position.count);const p=new Float32Array(n*3),q=new Float32Array(n*3);let i=0;for(const g of a){p.set(g.attributes.position.array,i);q.set(g.attributes.normal.array,i);i+=g.attributes.position.array.length}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(q,3));o[k]=g}return o}}
function rbox(w,h,d){if(LOW)return new THREE.BoxGeometry(w,h,d);const b=Math.min(.045,w/4,h/4,d/4),W=w/2-b,H=h/2-b,s=new THREE.Shape([[-W,-H],[W,-H],[W,H],[-W,H]].map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1});g.translate(0,0,-d/2+b);return g}
const under=(s,w,d,x=0,z=0)=>{s.box('dark',w-.28,.02,d-.28,x,-.002,z);for(let i=1;i<w||w==1&&i==1;i++)for(let j=1;j<d||d==1&&j==1;j++)if(w>1||d>1)s.cyl('main',w>1&&d>1?.33:.17,.03,x+(w>1?i-w/2:0),-.004,z+(d>1?j-d/2:0),'y',undefined,12);return s};
const plain=(w,d,h)=>s=>under(s.box('main',w-G*2,h*U-G,d-G*2,0,h*U/2,0).studs(w,d,h),w,d);
const allround=(w,d)=>s=>{plain(w,d,3)(s);for(let i=0;i<w;i++)for(const q of[-1,1])s.cyl('main',.3,.2,i-w/2+.5,.6,q*(d/2+.08),'z');for(let j=0;j<d;j++)for(const q of[-1,1])s.cyl('main',.3,.2,q*(w/2+.08),.6,j-d/2+.5,'x')};

const ring=(s,c,x,y,z)=>s.add(c,new THREE.TorusGeometry(.24,.09,8,20),x,y,z+.07).cyl('dark',.18,.06,x,y,z+.02,'z');
const panel=(s,w,h,st)=>{s.box('main',w-.04,h*U-.03,.38,0,h*U/2,-.3);for(const[x,y]of st)s.cyl('main',.3,.2,x,y,-.02,'z')};
const top=(s,h,...zs)=>{for(const[x,z]of zs)s.cyl('main',.3,.2,x,h*U+.08,z)};
const limbG=(s,h,m='main')=>{const H=h*U,b=H-.98;s.box('beam',.88,b,.48,0,.34+b/2,-.18).box(m,.9,b+.3,.34,0,.5+b/2,.3).box('beam',.86,.3,.84,0,H-.54,0).box('beam',.2,.72,.62,-.36,H-.12,0).box('beam',.2,.72,.62,.36,H-.12,0).ball('beam',.32,0,H,0).cyl('beam',.14,.45,0,.18,0).ball('beam',.37,0,0,0)};
/* n name, k group, w wide, d deep, h high in plates, clip = snaps onto sides too, sp = spinning centre */
/* where each piece has studs on top (from its middle), if not all over */
const TOPS={s22:[[-.5,-.5],[.5,-.5]],d22:[],ant:[],foot:[[-.5,-1],[.5,-1],[-.5,0],[.5,0]],jet:[],wings:[],nozzle:[],shield:[],cannon:[],gtile:[],wedge:[],jp:[[0,0]],fin:[[0,0]],cap:[[-.5,-1.500],[.5,-1.500]],blaster:[[0,-1]],laser:[[0,-1.500],[0,-.5]],rocket:[[-.5,-1],[.5,-1],[-.5,0],[.5,0]],sword:[[0,-1.500]],saw:[[0,-1],[0,0],[0,1]],glove:[[-.5,-1],[.5,-1]]};
/* pieces with no holes underneath, and pieces that go on sideways */
const NOHOLES=new Set(['wheel','jet','wings','nozzle','shield','saw','fin','limb','limbL','limbS','limb2','spring']),SIDEWAYS=t=>D[t].face||['jet','wings','shield','nozzle','sface'].includes(t);
/* studs on the front of side pieces: [across, up] */
const FRONTS={pan1:[[0,.5],[0,1.500]],pan3:[[0,.6],[0,1.600],[0,2.600]],pan2:[[-.5,.5],[.5,.5],[-.5,1.500],[.5,1.500]],thick:[[-.5,.5],[.5,.5],[-.5,1.500],[.5,1.500]],pan21:[[-.5,.6],[.5,.6]],pan11:[[0,.6]],dot:[[0,.6]],armor:[[0,1.600]],rings:[[-1,.6],[0,.6],[1,.6]],sface:[[-.5,2.120],[.5,2.120],[-.5,.5],[.5,.5]],nozzle:[[0,1.520]]};
const D={
b22:{n:'2 x 2',k:0,w:2,d:2,h:3},b42:{n:'4 x 2',k:0,w:4,d:2,h:3},b21:{n:'2 x 1',k:0,w:2,d:1,h:3},b11:{n:'1 x 1',k:0,w:1,d:1,h:3},b32:{n:'3 x 2',k:0,w:3,d:2,h:3},b41:{n:'4 x 1',k:0,w:4,d:1,h:3},
p22:{n:'Thin 2',k:0,w:2,d:2,h:1},p42:{n:'Thin 4',k:0,w:4,d:2,h:1},p62:{n:'Thin 6',k:0,w:6,d:2,h:1},p82:{n:'Thin 8',k:0,w:8,d:2,h:1},p44:{n:'Square',k:0,w:4,d:4,h:1},p21:{n:'Tiny',k:0,w:2,d:1,h:1},
n11:{n:'Side studs 1',k:0,w:1,d:1,h:3,g:allround(1,1)},n21:{n:'Side studs 2',k:0,w:2,d:1,h:3,g:allround(2,1)},n22:{n:'Side studs 4',k:0,w:2,d:2,h:3,g:allround(2,2)},
jp:{n:'Center stud',k:0,w:2,d:1,h:1,g:s=>{under(s.box('main',1.960,.38,.96,0,.2,0),2,1);s.cyl('main',.3,.2,0,.49,0)}},
s22:{n:'Slope',k:0,w:2,d:2,h:3,g:s=>{s.prof('main',[[-.98,0],[.98,0],[.98,.25],[0,1.18],[-.98,1.18]],2);for(const x of[-.5,.5])s.cyl('main',.3,.2,x,1.29,-.5)}},
rod:{n:'Round 1',k:0,w:1,d:1,h:3,g:s=>s.cyl('main',.38,.2,0,.1,0).cyl('main',.47,.98,0,.7,0,'y',.47,24).studs(1,1,3)},
r22:{n:'Round',k:0,w:2,d:2,h:3,g:s=>s.cyl('main',.97,1.18,0,.6,0,'y',.97,28).studs(2,2,3)},
d22:{n:'Dome',k:0,w:2,d:2,h:3,g:s=>s.cyl('main',.97,.3,0,.15,0,'y',.97,28).ball('main',.96,0,.28,0,Math.PI/2)},
c11:{n:'Cone',k:0,w:1,d:1,h:3,g:s=>s.cyl('main',.47,.95,0,.48,0,'y',.24).cyl('main',.24,.22,0,1.05,0)},
rp22:{n:'Round thin',k:0,w:2,d:2,h:1,g:s=>s.cyl('main',.97,.38,0,.2,0,'y',.97,28).studs(2,2,1)},
gtile:{n:'Ridged',k:0,w:1,d:2,h:1,g:s=>{s.box('main',.96,.22,1.960,0,.12,0);for(let i=0;i<5;i++)s.box('main',.96,.2,.2,0,.3,-.84+i*.42)}},
vent:{n:'Vent',k:0,w:2,d:1,h:3,g:s=>{s.box('main',1.960,1.180,.8,0,.6,-.09).studs(2,1,3).box('dark',1.800,.7,.05,0,.6,.32);for(const y of[.12,.6,1.080])s.box('main',1.960,.2,.16,0,y,.4);for(const x of[-.6,-.2,.2,.6])s.box('main',.09,.9,.1,x,.6,.36)}},
wedge:{n:'Wedge',k:0,w:2,d:1,h:5,clip:1,face:1,g:s=>{s.prof('main',[[-.49,.02],[-.2,.02],[.48,1.700],[.48,1.980],[-.49,1.980]],2);for(let i=0;i<4;i++)s.box('dark',1.500,.09,.1,0,.45+i*.34,-.03+i*.137,.38)}},

eyes:{n:'Eyes',k:1,w:2,d:1,h:3,g:s=>{plain(2,1,3)(s);for(const x of[-.48,.48])s.cyl('dark',.36,.08,x,.66,.5,'z').cyl('glow',.26,.1,x,.66,.53,'z')}},
visor:{n:'Visor',k:1,w:2,d:1,h:3,g:s=>{plain(2,1,3)(s);s.box('dark',1.8,.56,.1,0,.68,.5).box('red',1.5,.2,.1,0,.68,.55)}},
grin:{n:'Teeth',k:1,w:2,d:1,h:3,clip:1,g:s=>{plain(2,1,3)(s);s.box('dark',1.7,.62,.08,0,.58,.5);for(let i=0;i<5;i++)s.box('white',.27,.22,.1,-.6+i*.3,.74,.53).box('white',.27,.22,.1,-.6+i*.3,.44,.53)}},
joint:{n:'Joint',k:1,w:1,d:1,h:3,clip:1,joint:1,g:s=>s.ball('metal',.5,0,.6,0).box('main',.9,.32,.9,0,.17,0).box('main',.9,.32,.9,0,1.02,0).studs(1,1,3)},
foot:{n:'Foot',k:1,w:2,d:3,h:2,g:s=>{s.prof('main',[[-1.48,.1],[1.48,.1],[1.48,.3],[.5,.79],[-1.48,.79]],2);for(const x of[-.5,.5])for(const z of[-1,0])s.cyl('main',.3,.2,x,.88,z);s.box('dark',2,.12,3,0,.05,0)}},
core:{n:'Power star',k:1,w:2,d:1,h:3,clip:1,g:s=>{plain(2,1,3)(s);s.cyl('metal',.52,.1,0,.6,.5,'z');const p=[];for(let i=0;i<10;i++){const r=i%2?.18:.42,a=i*Math.PI/5+Math.PI/2;p.push(new THREE.Vector2(Math.cos(a)*r,Math.sin(a)*r))}s.add('glow',new THREE.ExtrudeGeometry(new THREE.Shape(p),{depth:.12,bevelEnabled:false}),0,.6,.52)}},
ant:{n:'Antenna',k:1,w:1,d:1,h:5,top:1,g:s=>s.box('dark',.9,.38,.9,0,.2,0).cyl('metal',.08,1.5,0,1.1,0).ball('red',.2,0,1.85,0)},

wheel:{n:'Wheel',k:2,w:1,d:2,h:6,sp:[0,1,0],g:s=>{s.cyl('dark@',1,.8,0,0,0,'x',1,26).cyl('main@',.55,.9,0,0,0,'x',.55,6).box('metal@',.94,.14,1,0,0,0).box('main',1-G*2,.38,1.96,0,2.2,0).box('metal',.2,1.1,.3,.0,1.6,0).studs(1,2,6)}},
jet:{n:'Jet pack',jet:1,k:2,w:2,d:1,h:6,clip:1,g:s=>{for(const x of[-.5,.5])s.cyl('main',.45,1.5,x,1.25,0,'y',.45).ball('main',.45,x,2,0,Math.PI/2).cyl('dark',.4,.5,x,.3,0,'y',.24).cyl('glow',.3,.06,x,.06,0);s.box('metal',.9,.3,.5,0,1.5,0)}},
nozzle:{n:'Thruster',k:2,w:1,d:1,h:5,clip:1,jet:1,half:1,hinge:1,sp:[0,1,0],g:s=>s.box('c:gray',.9,.9,.7,0,1.520,-.14).cyl('c:gray',.3,.2,0,1.520,.28,'z').ball('beam@',.25,0,0,0).cyl('c:gray@',.28,.4,0,-.35,0,'y',.4).cyl('main@',.42,1.050,0,-1.020,0,'y',.42,8).cyl('main@',.25,.7,0,-1.050,0)},
fin:{n:'Tail fin',k:2,w:1,d:1,h:9,clip:1,g:s=>{s.box('main',.94,3.560,.4,0,1.790,-.28);s.prof('main',[[.9,.02],[-.04,.02],[-.04,3.560],[.3,3.560],[.3,1.700]],.94);for(let i=0;i<3;i++)s.box('dark',.6,.2,.06,0,2.050+i*.45,.31);top(s,9,[0,0])}},
wings:{n:'Wings',k:2,w:6,d:1,h:5,clip:1,g:s=>{s.box('dark',1,1.6,.8,0,1,0);for(const m of[-1,1]){const p=[[.4,.5],[1.4,.35],[2.95,1.3],[2.8,1.95],[.4,1.7]].map(q=>new THREE.Vector2(q[0]*m,q[1]));if(m<0)p.reverse();s.add('main',new THREE.ExtrudeGeometry(new THREE.Shape(p),{depth:.18,bevelEnabled:false}),0,0,-.1);s.box('red',.5,.2,.24,m*2.4,1.5,0)}}},
spring:{n:'Spring foot',k:2,w:2,d:2,h:4,g:s=>{s.box('main',1.96,.38,1.96,0,1.4,0).box('main',1.96,.3,1.96,0,.16,0).studs(2,2,4);for(let i=0;i<4;i++)s.add('metal',new THREE.TorusGeometry(.6,.09,8,20),0,.42+i*.24,0,Math.PI/2+.12)}},

/* real toy style joints: whatever hangs below (or a head above a neck) bends here */
limb:{n:'Short limb',k:1,w:1,d:1,h:5,clip:1,ball:1,half:1,g:s=>limbG(s,5)},limbL:{n:'Long limb',k:1,w:1,d:1,h:7,clip:1,ball:1,half:1,g:s=>limbG(s,7)},
limbS:{n:'Stud limb',k:1,w:1,d:1,h:7,clip:1,ball:1,half:1,g:s=>{limbG(s,7,'beam');ring(s,'beam',0,.75,.46);ring(s,'beam',0,1.550,.46)}},limb2:{n:'Two color limb',k:1,w:1,d:1,h:7,clip:1,ball:1,half:1,g:s=>{limbG(s,7,'c:pine');s.box('main',.92,1.050,.36,0,1.700,.31)}},
ankle:{n:'Ankle',k:1,w:1,d:1,h:2,ball:1,half:1,g:s=>s.box('main',.9,.36,.9,0,.19,0).box('main',.2,.6,.6,-.38,.62,0).box('main',.2,.6,.6,.38,.62,0).ball('beam',.32,0,.8,0)},
neck:{n:'Neck',k:1,w:1,d:1,h:2,ball:1,neck:1,half:1,g:s=>s.box('main',.2,.6,.6,-.4,.3,0).box('main',.2,.6,.6,.4,.3,0).ball('beam',.34,0,.4,0).cyl('beam',.14,.4,0,.65,0)},
sface:{n:'Stud face',k:1,w:2,d:1,h:8,clip:1,g:s=>{for(const x of[-.5,.5])s.box('main',.97,2.200,.38,x,2.080,-.3);s.box('beam',1.96,.95,.38,0,.49,-.3);for(const x of[-.5,.5]){ring(s,'main',x,2.120,-.11);ring(s,'beam',x,.5,-.11)}}},
cap:{n:'Cap',k:1,w:2,d:4,h:2,hinge:1,flip:[-3,.32],sp:[0,.32,-.35],g:s=>{s.box('c:gray',1.96,.38,1.500,0,.2,-1.250);for(const x of[-.5,.5])s.cyl('c:gray',.3,.2,x,.48,-1.500);s.cyl('c:gray@',.26,1.500,0,0,0,'x').box('c:gray@',1,.2,.5,0,0,.3).box('c:gray@',.97,.36,1.960,-.5,-.02,1.350).box('c:gray@',.97,.36,1.960,.5,-.02,1.350).box('main@',1.960,.36,1.960,0,.35,1.350)}},

/* panels: hug the side of whatever they touch, studs facing out */
pan1:{n:'Side 1 x 2',k:4,w:1,d:1,h:5,clip:1,face:1,half:1,g:s=>panel(s,1,5,[[0,.5],[0,1.500]])},
pan3:{n:'Side 1 x 3',k:4,w:1,d:1,h:8,clip:1,face:1,half:1,g:s=>panel(s,1,8,[[0,.6],[0,1.600],[0,2.600]])},
pan2:{n:'Side 2 x 2',k:4,w:2,d:1,h:5,clip:1,face:1,half:1,g:s=>panel(s,2,5,[[-.5,.5],[.5,.5],[-.5,1.500],[.5,1.500]])},
pan21:{n:'Side 2 x 1',k:4,w:2,d:1,h:3,clip:1,face:1,half:1,g:s=>panel(s,2,3,[[-.5,.6],[.5,.6]])},
tile:{n:'Smooth',k:4,w:2,d:1,h:3,clip:1,face:1,half:1,g:s=>panel(s,2,3,[])},
grille:{n:'Grille',k:4,w:1,d:1,h:5,clip:1,face:1,half:1,g:s=>{s.box('dark',.94,1.900,.16,0,1,-.41);for(const x of[-.36,0,.36])s.box('main',.2,1.960,.3,x,1,-.26);for(const y of[.1,1.880])s.box('main',.94,.14,.22,0,y,-.38)}},
dot:{n:'Round dot',k:4,w:1,d:1,h:3,clip:1,face:1,half:1,g:s=>s.cyl('main',.46,.34,0,.6,-.32,'z').cyl('main',.3,.2,0,.6,-.08,'z')},
armor:{n:'Armor',k:4,w:1,d:1,h:5,clip:1,face:1,half:1,g:s=>{s.box('c:gray',.92,1.900,.38,0,1.050,-.3).box('main',.86,.7,.36,0,1.600,.05).cyl('main',.26,.2,0,1.600,.32,'z');s.prof('main',[[-.1,1.250],[.3,1.250],[.36,.7],[.2,.1],[-.05,-.35],[-.1,-.35]],.86)}},
pan11:{n:'Side 1 x 1',k:4,w:1,d:1,h:3,clip:1,face:1,half:1,g:s=>panel(s,1,3,[[0,.6]])},
curve:{n:'Round tile',k:4,w:1,d:1,h:3,clip:1,face:1,half:1,g:s=>s.box('main',.94,.68,.38,0,.84,-.3).cyl('main',.47,.38,0,.5,-.3,'z')},
slant:{n:'Slant',k:4,w:2,d:1,h:3,clip:1,face:1,half:1,g:s=>s.prof('main',[[-.49,.02],[-.3,.02],[.12,.9],[.12,1.180],[-.49,1.180]],2)},
tank:{n:'Round tank',all:1,k:4,w:4,d:1,h:5,clip:1,face:1,g:s=>s.add('main',new THREE.CylinderGeometry(.98,.98,3.940,30,1,false,0,Math.PI),0,1,-.49,0,0,Math.PI/2).box('main',3.940,1.960,.03,0,1,-.48)},
flat:{n:'Smooth 1 x 2',k:4,w:1,d:1,h:5,clip:1,face:1,half:1,g:s=>panel(s,1,5,[])},
thick:{n:'Thick 2 x 2',k:4,w:2,d:1,h:5,clip:1,face:1,half:1,g:s=>{s.box('main',1.960,1.970,.62,0,1,-.18);for(const x of[-.5,.5])for(const y of[.5,1.500])s.cyl('main',.3,.2,x,y,.22,'z')}},
slantU:{n:'Slant up',k:4,w:2,d:1,h:3,clip:1,face:1,half:1,g:s=>s.prof('main',[[-.49,.02],[.12,.02],[.12,.3],[-.25,1.180],[-.49,1.180]],2)},
rings:{n:'Ring plate',k:4,w:3,d:1,h:3,clip:1,face:1,half:1,g:s=>{s.box('main',2.960,1.170,.38,0,.6,-.3);for(const x of[-1,0,1])ring(s,'main',x,.6,-.11)}},
bar:{n:'Clip bar',k:4,w:1,d:1,h:5,clip:1,face:1,half:1,g:s=>s.box('main',.7,.8,.5,0,1,-.24).cyl('main',.17,2,0,1,.15).cyl('main',.3,.3,0,.15,.15).cyl('main',.3,.3,0,1.850,.15).cyl('main',.27,.2,0,.6,.15).cyl('main',.27,.2,0,1.400,.15)},
tube:{n:'Underside',k:4,w:2,d:1,h:8,clip:1,face:1,half:1,g:s=>{s.box('main',1.960,3.160,.16,0,1.600,-.41);for(const x of[-.91,.91])s.box('main',.14,3.160,.4,x,1.600,-.22);for(const y of[.1,3.100])s.box('main',1.960,.14,.4,0,y,-.22);for(const y of[1.100,2.100]){s.add('main',new THREE.TorusGeometry(.33,.07,8,20),0,y,-.1);s.cyl('dark',.28,.04,0,y,-.31,'z')}for(const y of[.6,1.600,2.600])for(const x of[-.5,.5])s.cyl('dark',.13,.04,x,y,-.32,'z')}},

blaster:{n:'Blaster',k:3,w:1,d:3,h:3,clip:1,mz:[0,.62,1.5],g:s=>{s.box('main',.94,1.1,1.5,0,.58,-.72).box('dark',.7,.7,.9,0,.62,.4).cyl('metal',.24,.7,0,.62,1.1,'z').cyl('dark',.32,.18,0,.62,1.4,'z').box('glow',.5,.12,.8,0,1.14,-.5);top(s,3,[0,-1])}},
laser:{n:'Laser',k:3,w:1,d:4,h:2,clip:1,mz:[0,.4,2],g:s=>{s.box('main',.94,.76,1.700,0,.39,-1.1).cyl('metal',.14,2,0,.4,.7,'z').cyl('red',.2,.24,0,.4,1.82,'z');for(let i=0;i<4;i++)s.cyl('red',.28,.12,0,.4,.1+i*.4,'z');top(s,2,[0,-1.500],[0,-.5])}},
rocket:{n:'Rockets',k:3,w:2,d:3,h:3,clip:1,mz:[0,.6,1.5],g:s=>{s.box('main',1.94,1.16,2.3,0,.59,-.32);for(const x of[-.48,.48])s.cyl('dark',.4,.2,x,.6,.88,'z').cyl('white',.27,.7,x,.6,1,'z').cyl('red',.27,.4,x,.6,1.3,'z',.04);top(s,3,[-.5,-1],[.5,-1],[-.5,0],[.5,0]);under(s,2,2,0,-.500)}},
cannon:{n:'Cannon',k:3,w:1,d:1,h:8,clip:1,mz:[0,3.300,0],g:s=>s.cyl('c:brown',.38,.3,0,.15,0).cyl('c:brown',.47,1.300,0,.9,0,'y',.47,24).cyl('main',.36,.3,0,1.700,0).cyl('main',.47,1.250,0,2.450,0,'y',.47,24).cyl('dark',.3,.16,0,3.100,0)},
sword:{n:'Sword',k:3,w:1,d:5,h:2,clip:1,melee:1,g:s=>{s.cyl('dark',.2,1.2,0,.4,-1.9,'z').box('main',.94,.78,.94,0,.4,-1.500).box('metal',.16,.6,3.1,0,.4,.5).cyl('metal',.3,.45,0,.4,2.2,'z',.02,4);top(s,2,[0,-1.500])}},
saw:{n:'Buzz saw',k:3,w:1,d:3,h:7,clip:1,melee:1,sp:[0,1.35,0],g:s=>{s.cyl('metal@',1.12,.16,0,0,0,'x',1.12,24).cyl('main@',.4,.5,0,0,0,'x');for(let i=0;i<12;i++){const a=i*Math.PI/6;s.box('metal@',.14,.34,.34,0,Math.sin(a)*1.17,Math.cos(a)*1.17,a)}s.box('main',.94,.4,2.940,0,2.590,0).box('dark',.16,1.500,.34,-.36,1.800,0).box('dark',.16,1.500,.34,.36,1.800,0);top(s,7,[0,-1],[0,0],[0,1])}},
glove:{n:'Big punch',k:3,w:2,d:3,h:4,clip:1,melee:1,g:s=>{s.box('dark',1.2,1,.9,0,.75,-1).cyl('white',.66,.35,0,.78,-.4,'z').add('main',new THREE.SphereGeometry(.8,18,14).scale(1.12,.96,1.1),0,.78,.55).ball('main',.32,-.75,1.05,.35);s.box('main',1.940,.36,.94,0,1.400,-1);top(s,4,[-.5,-1],[.5,-1])}},
shield:{n:'Shield',k:3,w:3,d:1,h:7,clip:1,g:s=>{const p=[[-1.4,2.6],[1.4,2.6],[1.4,1.1],[0,.05],[-1.4,1.1]].reverse().map(q=>new THREE.Vector2(...q));s.add('main',new THREE.ExtrudeGeometry(new THREE.Shape(p),{depth:.25,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1}),0,.03,0).box('white',.4,1.9,.12,0,1.55,.34).box('white',2.1,.4,.12,0,1.75,.34).box('dark',.7,.8,.5,0,1.4,-.24)}}
};
const COL={red:'#e01f26',yellow:'#ffc90f',blue:'#1464d2',green:'#1d9c3f',orange:'#ff7a12',purple:'#7d3cc4',white:'#f4f5f2',gray:'#a4acb4',black:'#22262c',lime:'#a5d11d',cyan:'#1c9ad6',clear:'#9fe3ff',teal:'#12a79a',iron:'#5c636b',brown:'#5b2c1a',navy:'#12315e',maroon:'#8a1220',pine:'#14502f'};
const M={},std=(c,o)=>new THREE.MeshStandardMaterial({color:c,roughness:.24,metalness:0,...o});
const mat=n=>M[n]??=({dark:()=>std('#2a2f37',{roughness:.45}),metal:()=>std('#c9d0d8',{metalness:.75,roughness:.28}),beam:()=>std('#5c636b',{roughness:.35}),gold:()=>std('#ffb400',{metalness:.35,roughness:.2,emissive:'#ff9d00',emissiveIntensity:.35}),glow:()=>std('#ffe45c',{emissive:'#ffc21a',emissiveIntensity:.9}),
 'c:clear':()=>std(COL.clear,{transparent:true,opacity:.55,roughness:.08})}[n]||(()=>std(COL[n.slice(2)]||'#888')))();
const slotMat=(s,c)=>s=='main'?mat('c:'+c):s=='red'?mat('c:red'):s=='white'?mat('c:white'):mat(s);
const GEO={};
function geo(t){if(GEO[t])return GEO[t];const d=D[t],s=new Shape3();(d.g||plain(d.w,d.d,d.h))(s);return GEO[t]=s.done()}
/* the same piece with fewer corners, for robots made of a great many pieces */
const GEOL={};function geoLow(t){if(GEOL[t])return GEOL[t];const d=D[t],s=new Shape3();LOW=true;try{(d.g||plain(d.w,d.d,d.h))(s)}finally{LOW=false}return GEOL[t]=s.done()}
function partMesh(t,c,over){const d=D[t],g=geo(t),o=new THREE.Group();let sp;
 for(const k in g){const spin=k.endsWith('@'),m=new THREE.Mesh(g[k],over||slotMat(spin?k.slice(0,-1):k,c));m.castShadow=m.receiveShadow=!over;if(spin){if(!sp){sp=new THREE.Group();sp.position.set(...d.sp);sp.name='spin';o.add(sp)}sp.add(m)}else o.add(m)}
 o.userData.spin=d.hinge?null:sp;o.userData.hinge=d.hinge?sp:null;return o}

D.fist={n:'Punch',k:9,w:1,d:1,h:1,melee:1};
/* a clip hinge only swings one way: keep just the up-and-down part of any bend */
const flipQ=(p,q)=>{const f=D[p.t].flip;if(!f||!q)return q;let a=2*Math.atan2(q[0],q[3]);a=clamp(Math.atan2(Math.sin(a),Math.cos(a)),...f);return[Math.sin(a/2),0,0,Math.cos(a/2)]};
const setHinge=(m,p)=>{const h=m.userData.hinge;if(h)h.quaternion.set(...(flipQ(p,p.q)||[0,0,0,1]));return m};
/* a part in a robot: {t,x,y,z,r,c}: x,z = corner in studs, y in plates */
const foot=(t,r)=>r%2?[D[t].d,D[t].w]:[D[t].w,D[t].d];
const box=p=>{if(p.g)return{x0:0,x1:1,z0:0,z1:1,y0:-99,y1:-98,v:1};const[w,d]=foot(p.t,p.r);return{x0:p.x,x1:p.x+w,z0:p.z,z1:p.z+d,y0:p.y,y1:p.y+D[p.t].h,v:p.v}};
const seat=(o,p)=>{setHinge(o,p);const[w,d]=foot(p.t,p.r);o.position.set(p.x+w/2,p.y*U,p.z+d/2);o.rotation.y=p.r*Math.PI/2;return o};
const ov=(a0,a1,b0,b1)=>Math.min(a1,b1)-Math.max(a0,b0);
const hits=(a,b)=>!a.v&&!b.v&&ov(a.x0,a.x1,b.x0,b.x1)>0&&ov(a.z0,a.z1,b.z0,b.z1)>0&&ov(a.y0,a.y1,b.y0,b.y1)>0;
const stacked=(a,b)=>(a.y1==b.y0||b.y1==a.y0)&&ov(a.x0,a.x1,b.x0,b.x1)>0&&ov(a.z0,a.z1,b.z0,b.z1)>0;
const beside=(a,b)=>{const y=ov(a.y0,a.y1,b.y0,b.y1),x=ov(a.x0,a.x1,b.x0,b.x1),z=ov(a.z0,a.z1,b.z0,b.z1);return y>0&&(x==0&&z>0||z==0&&x>0)};
const studded=(p,q,a,b)=>!D[p.t].face&&!D[q.t].face&&stacked(a,b);
const joins=(p,q,a=box(p),b=box(q))=>studded(p,q,a,b)||((D[p.t].clip||D[q.t].clip)&&beside(a,b)&&backs(p,q,a,b));
/* a panel only holds on by its back */
const onBack=(p,a,b)=>[a.z0==b.z1,a.x0==b.x1,a.z1==b.z0,a.x1==b.x0][p.r],backs=(p,q,a,b)=>!(D[p.t].ball&&D[q.t].ball)&&(!D[p.t].face||D[p.t].all||onBack(p,a,b))&&(!D[q.t].face||D[q.t].all||onBack(q,b,a));

/* what a piece does. do = {k: job, w: when, a: shot, s: size 0-2} is what the builder chose */
const JOBS={none:['x','Nothing'],blaster:['blaster','Blaster'],laser:['laser','Laser'],rocket:['rocket','Rocket'],cannon:['cannon','Cannon'],glove:['glove','Punch'],sword:['sword','Slash'],saw:['saw','Saw'],shield:['shield','Shield'],jet:['jet','Fly'],dash:['speed','Zoom'],spring:['jump','Big jump'],wings:['wings','Glide'],magnet:['magnet','Magnet'],heal:['heal','Fix me'],core:['core','More power'],ant:['aim','Better aim']};
const WHEN={press:['tap','I tap'],near:['near','Enemy is close'],hit:['crack','I get hit'],auto:['clock','By itself']},WHENT={press:'You tap its button, or tap an enemy',near:'It goes off when an enemy is close',hit:'It goes off when you get hit',auto:'It keeps going off all by itself'},SHOTS=['ball','fire','ice','zap'],GUNK=['blaster','laser','rocket','cannon','glove','sword','saw'],PRESSY=[...GUNK,'shield','jet','dash','magnet','heal'];
const job=p=>p.do?p.do.k:D[p.t].jet?'jet':p.t,when=p=>p.do?.w||'press';

/* ---------- the one building rule: a stud goes in a hole ---------- */
const spin=(p,x,z)=>{for(let i=0;i<p.r;i++)[x,z]=[z,-x];const[w,d]=foot(p.t,p.r);return[p.x+w/2+x,p.z+d/2+z]};
const cellsOf=t=>{const d=D[t],o=[];for(let i=0;i<d.w;i++)for(let j=0;j<d.d;j++)o.push([i-d.w/2+.5,j-d.d/2+.5]);return o};
const topStuds=p=>D[p.t].face||D[p.t].ball?[]:(TOPS[p.t]||cellsOf(p.t)).map(c=>spin(p,...c)),holes=p=>NOHOLES.has(p.t)||D[p.t].face?[]:cellsOf(p.t).map(c=>spin(p,...c));
/* studs that point sideways: where they are and which way (0 front, 1 left, 2 back, 3 right) */
function sideStuds(p){const o=[],add=(x,y,z,d)=>{const[X,Z]=spin(p,x,z);o.push({x:X,y:p.y*U+y,z:Z,d:(d+p.r)%4})},t=D[p.t];if(/^n\d/.test(p.t)){for(let i=0;i<t.w;i++){add(i-t.w/2+.5,.6,t.d/2,0);add(i-t.w/2+.5,.6,-t.d/2,2)}for(let j=0;j<t.d;j++){add(t.w/2,.6,j-t.d/2+.5,1);add(-t.w/2,.6,j-t.d/2+.5,3)}}for(const[x,y]of FRONTS[p.t]||[])add(x,y,t.d/2,0);return o}
const onStud=(lo,hi)=>topStuds(lo).some(([x,z])=>holes(hi).some(([a,b])=>Math.abs(a-x)<.01&&Math.abs(b-z)<.01));
const sideOn=(p,q)=>{if(!SIDEWAYS(p.t))return false;const b=box(p),any=p.t=='jet'||p.t=='wings';return sideStuds(q).some(s=>{const flat=s.d%2?s.x:s.z,face=[b.z0,b.x0,b.z1,b.x1][s.d];return Math.abs(flat-face)<.01&&(any||s.d==p.r)&&s.y>b.y0*U&&s.y<b.y1*U&&(s.d%2?s.z>b.z0&&s.z<b.z1:s.x>b.x0&&s.x<b.x1)})};
/* balls snap on: under a brick, under another ball, or on a side */
const ballOn=(p,q,a,b)=>{const P=D[p.t].ball||D[p.t].joint,Q=D[q.t].ball||D[q.t].joint;if(!P&&!Q)return false;if(stacked(a,b)){const lo=a.y1==b.y0?p:q,hi=lo==p?q:p;if(D[lo.t].face||D[hi.t].face)return false;if(D[lo.t].ball)return true;return D[hi.t].ball&&!NOHOLES.has(hi.t)?onStud(lo,hi):D[hi.t].joint?onStud(lo,hi):false}return beside(a,b)&&!(P&&Q)&&(P?!D[q.t].face:!D[p.t].face)&&(D[p.t].joint||D[q.t].joint||/^limb/.test(P?p.t:q.t))};
function fits(p,q,a=box(p),b=box(q)){if(p.g||q.g)return false;if(a.y1==b.y0&&ov(a.x0,a.x1,b.x0,b.x1)>0&&ov(a.z0,a.z1,b.z0,b.z1)>0&&onStud(p,q))return true;if(b.y1==a.y0&&ov(a.x0,a.x1,b.x0,b.x1)>0&&ov(a.z0,a.z1,b.z0,b.z1)>0&&onStud(q,p))return true;return ballOn(p,q,a,b)||sideOn(p,q)||sideOn(q,p)}

/* ---------- the brain: works out legs, arms, head and powers from the shape ---------- */
const heldLast=l=>{const h=l.filter(p=>p.g);for(const s of[1,-1]){const m=h.filter(p=>p.g.s==s);if(m.length&&!m.some(p=>!p.g.f))delete m[0].g.f}return[...l.filter(p=>!p.g),...h]};
const upright=t=>{const d=D[t];return d.mz?d.mz[1]>d.mz[2]+1:d.h*U>Math.max(d.w,d.d)};
/* in the hand a piece points along the arm, so raising the arm aims it */
function gripSeat(o,p,b){setHinge(o,p);const d=D[p.t],x=(b.x0+b.x1)/2,y=b.y0*U,z=(b.z0+b.z1)/2;o.rotation.set(0,0,0);if(upright(p.t)){o.rotation.x=Math.PI;o.position.set(x,y+Math.min(.5,d.h*U*.2),z)}else{o.rotation.x=Math.PI/2;o.position.set(x,y+Math.max(0,d.d/2-1.300)-d.d*.5+.9,z-d.h*U/2)}return o}
/* a gun made of many pieces keeps its shape: the barrel leads and the rest follow it */
const plainSeat=p=>{const o=seat(new THREE.Group,{...p,g:undefined});o.updateMatrix();return o.matrix};
function gripAll(o,p,parts,b){const same=parts.filter(q=>q.g&&q.g.s==p.g.s),lead=same.find(q=>!q.g.f)||p;if(same.length<2)return gripSeat(o,p,b);const G=gripSeat(new THREE.Group,lead,b);G.position.z+=1.050;G.updateMatrix();const m=G.matrix.clone().multiply(plainSeat(lead).invert()).multiply(plainSeat(p));setHinge(o,p);m.decompose(o.position,o.quaternion,o.scale);return o}
/* the pieces that belong to a gun: everything that would come off with it */
function gunPieces(parts,i){const p=parts[i];if(p.j)return parts.map((_,k)=>k).filter(k=>parts[k].j==p.j);const R=understand(parts),all=parts.map((_,k)=>k).filter(k=>R.links[k].length&&!parts[k].g);if(R.core==null||p.g||i==R.core)return[i];const tail=R.comps(new Set(all.filter(k=>k!=i))).filter(c=>!c.includes(R.core)&&c.length<9).flat();if(R.role[i]!='body')return[i,...tail.filter(k=>!D[parts[k].t].ball)];
 const c=R.comps(new Set(all.filter(k=>!D[parts[k].t].all))).find(c=>c.includes(i))||[i];return!c.includes(R.core)&&c.length<15&&c.every(k=>R.role[k]=='body'&&!/eyes|visor|sface/.test(parts[k].t))?c:[i,...tail]}
const gripLen=p=>upright(p.t)?D[p.t].h*U:D[p.t].d;
function understand(parts){const n=parts.findIndex(p=>p.g);if(n<0)return understand0(parts);const R=understand0(parts.slice(0,n));R.parts=parts;R.hand={};R.loose??=[];
 for(let i=n;i<parts.length;i++){const as=R.limbs.filter(l=>l.kind=='arm'),l=as.find(l=>l.side==parts[i].g.s)||as[0];R.links[i]=[];if(!l){R.role[i]='loose';R.loose.push(i);R.B[i]={...R.B[0]};continue}
  const h=l.parts.filter(j=>j<n).reduce((a,j)=>R.B[j].y0<R.B[a].y0?j:a);R.hand[i]=h;R.links[i].push(h);R.links[h].push(i);R.role[i]='arm';R.B[i]={...R.B[h]};l.parts.push(i);(l.holds??=[]).push(i);for(const s of R.balls||[])if(s.sub.includes(h))s.sub.push(i)}
 R.stats=stats(parts,R);return R}
function understand0(parts){
 const n=parts.length,B=parts.map(box),role=Array(n).fill('body'),R={parts,B,role,limbs:[],head:null};
 if(!n){R.links=[];R.stats=stats(parts,R);return R}
 const L=parts.map(()=>[]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(studded(parts[i],parts[j],B[i],B[j])){L[i].push(j);L[j].push(i)}
 const st=L.map((l,i)=>D[parts[i].t].ball?l.filter(j=>B[j].y0==B[i].y1).length:l.length);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=D[parts[i].t],b=D[parts[j].t];if(((a.clip&&(a.joint||!st[i]))||(b.clip&&(b.joint||!st[j])))&&beside(B[i],B[j])&&backs(parts[i],parts[j],B[i],B[j])){L[i].push(j);L[j].push(i)}}
 R.links=L;
 const comps=set=>{const seen=new Set,out=[];for(const s of set){if(seen.has(s))continue;const c=[s];seen.add(s);for(let k=0;k<c.length;k++)for(const j of L[c[k]])if(set.has(j)&&!seen.has(j)){seen.add(j);c.push(j)}out.push(c)}return out};
 R.comps=comps;
 const vol=c=>c.reduce((s,i)=>s+D[parts[i].t].w*D[parts[i].t].d*D[parts[i].t].h,0);
 {const cs=comps(new Set(parts.map((_,i)=>i))).sort((a,b)=>vol(b)-vol(a));cs.slice(1).flat().forEach(i=>role[i]='loose');R.loose=cs.slice(1).flat()}
 const KB=B.filter((_,i)=>role[i]!='loose'),minY=Math.min(...KB.map(b=>b.y0)),maxY=Math.max(...KB.map(b=>b.y1)),H=maxY-minY;
 const mid=(c,a,b)=>c.reduce((s,i)=>s+(B[i][a]+B[i][b])/2,0)/c.length;
 const limb=(kind,c,piv)=>{c.forEach(i=>role[i]=kind);R.limbs.push({kind,parts:c,piv,side:Math.sign(mid(c,'x0','x1'))||1})};
 const free=()=>new Set(parts.map((_,i)=>i).filter(i=>role[i]=='body'));
 const NL=parts.map((_,i)=>i).filter(i=>role[i]!='loose'),core=NL.reduce((a,i)=>{const v=i=>D[parts[i].t].ball?-1:vol([i]);return v(i)>v(a)?i:a});R.core=core;
 R.balls=NL.filter(i=>D[parts[i].t].ball&&i!=core).map(b=>{const cs=comps(new Set(NL.filter(i=>i!=b))),q=B[b],nk=D[parts[b].t].neck;return{b,sub:[b,...cs.filter(c=>!c.includes(core)).flat()],piv:V((q.x0+q.x1)/2,nk?q.y0*U+.4:q.y1*U-(parts[b].t=='ankle'?0:0),(q.z0+q.z1)/2)}}).sort((a,b)=>b.sub.length-a.sub.length);
 R.balls.forEach((s,k)=>{s.up=R.balls.slice(0,k).filter(o=>o.sub.includes(s.b)).pop();if(s.up)return;if(D[parts[s.b].t].neck){s.sub.forEach(i=>role[i]='head');R.head={parts:s.sub,piv:s.piv,ball:s}}else{limb(s.sub.some(i=>B[i].y0==minY)&&B[s.b].y1-minY<H*.62?'leg':'arm',s.sub,s.piv);R.limbs[R.limbs.length-1].ball=s}});
 const js=parts.map((p,i)=>i).filter(i=>D[parts[i].t].joint&&role[i]=='body');
 if(js.length&&!js.includes(core)){const s=free();js.forEach(j=>s.delete(j));const cs=comps(s).sort((a,b)=>vol(b)-vol(a));
  for(const c of cs.slice(1)){const j=js.find(j=>L[j].some(k=>c.includes(k)));if(j==null)continue;const b=B[j],low=Math.min(...c.map(i=>B[i].y0))==minY&&b.y0-minY<H*.6;limb(low?'leg':'arm',c,V((b.x0+b.x1)/2,(b.y0+1.5)*U,(b.z0+b.z1)/2))}}
 if(!R.limbs.some(l=>l.kind=='leg')){const F=[...free()],ys=[...new Set(F.map(i=>B[i].y1))].filter(y=>y-minY<=H*.62||y-minY<=6).sort((a,b)=>b-a);
  for(const y of ys){const cs=comps(new Set(F.filter(i=>B[i].y1<=y))).filter(c=>c.some(i=>B[i].y0==minY));if(cs.length>1&&cs.length<9&&F.length>cs.flat().length){cs.forEach(c=>{const t=Math.max(...c.map(i=>B[i].y1));limb('leg',c,V(mid(c,'x0','x1'),t*U,mid(c,'z0','z1')))});break}}}
 {const F=[...free()],K=F.filter(i=>!D[parts[i].t].clip),lg=R.limbs.filter(l=>l.kind=='leg'),big=lg.length>1?lg.reduce((q,l)=>q+l.piv.x,0)/lg.length:K.length?(Math.min(...K.map(i=>B[i].x0))+Math.max(...K.map(i=>B[i].x1)))/2:0,cx=Math.round(big*2)/2;
  const out=new Set(F.filter(i=>B[i].x0>=cx+1||B[i].x1<=cx-1));
  for(const c of comps(out)){const tops=c.filter(i=>L[i].some(j=>!c.includes(j)&&B[j].y0==B[i].y1)),t=tops.length?B[tops[0]].y1:0,tall=t-Math.min(...c.map(i=>B[i].y0));
   if(tops.length&&tall>=3){limb('arm',c,V(mid(tops,'x0','x1'),t*U,mid(tops,'z0','z1')))}}}
 const e=R.head?-1:parts.findIndex((p,i)=>/eyes|visor|sface/.test(p.t)&&role[i]=='body'&&B[i].y0-minY>H*.5);
 if(e>=0){const s=[...free()].filter(i=>B[i].y0>=B[e].y0),c=comps(new Set(s)).find(c=>c.includes(e));if(c&&c.length<free().size&&c.every(i=>!/jet|wings|nozzle/.test(parts[i].t))){c.forEach(i=>role[i]='head');R.head={parts:c,piv:V(mid(c,'x0','x1'),B[e].y0*U,mid(c,'z0','z1'))}}}
 const T=[...free()];R.main=core;
 R.stats=stats(parts,R);return R}
function stats(parts,R){const c={};let v=0;for(const p of parts){const j=job(p);c[j]=(c[j]||0)+1;if(p.t=='wheel'&&j!='wheel')c.wheel=(c.wheel||0)+1;v+=D[p.t].w*D[p.t].d*D[p.t].h/3}
 const legs=R.limbs.filter(l=>l.kind=='leg').length,arms=R.limbs.filter(l=>l.kind=='arm').length,wheels=c.wheel||0;
 const heavy=clamp(1.22-v/190,.5,1.15);
 const power=['blaster','laser','rocket','cannon','sword','saw','glove'].reduce((s,k)=>s+(c[k]||0),0),over=Math.max(0,power-6),load=Math.max(.4,1/(1+over*.03)),turn=over?Math.max(.75,6/(1+over*.09)):0;
 return{c,v,legs,arms,wheels,load,turn,hp:Math.round(clamp(70+v*1.15,70,290)),speed:(wheels?15:legs?10.500:6)*heavy*load,fly:!!c.jet,wing:!!c.wings,jump:c.spring?19:12.500,regen:16*(1+.6*(c.core||0)),aim:!!c.ant,power}}

/* a jointed 3D robot that can move */
function rig(parts){const R=understand(parts),root=new THREE.Group(),B=R.B;R.root=root;
 if(!parts.length)return R;
 const lo=Math.min(...B.map(b=>b.y0))*U,x=(Math.min(...B.map(b=>b.x0))+Math.max(...B.map(b=>b.x1)))/2,main=B.filter((b,i)=>!D[parts[i].t].clip),mb=main.length?main:B,z=(Math.min(...mb.map(b=>b.z0))+Math.max(...mb.map(b=>b.z1)))/2;
 const O=V(x,lo,z),torso=new THREE.Group();root.add(torso);R.torso=torso;R.mesh=[];R.spins=[];R.jets=[];R.guns={};R.press=new Set;
 R.height=Math.max(...B.map(b=>b.y1))*U-lo;R.radius=clamp(Math.max(...mb.map(b=>Math.max(Math.abs(b.x0-x),Math.abs(b.x1-x)))),1,5)*.85;R.lo=lo;
 const grp=piv=>{const g=new THREE.Group();g.position.copy(piv).sub(O);torso.add(g);return g};
 const home=parts.map(()=>[torso,O]);
 const rest=(g,k)=>{const q=parts[k]&&flipQ(parts[k],parts[k].q);g.userData.key=k;g.userData.flip=parts[k]&&D[parts[k].t].flip;g.userData.rest=new THREE.Quaternion(...(q||[0,0,0,1]))};R.segOf=parts.map(()=>null);
 R.limbs.forEach((l,i)=>{l.g=grp(l.piv);rest(l.g,l.ball?l.ball.b:Math.min(...l.parts));l.sub=[];if(l.ball)l.ball.g=l.g;l.ph=l.kind=='leg'?((l.side>0?0:1)+(l.piv.z>z+.6?1:0))*Math.PI:0;l.parts.forEach(i=>home[i]=[l.g,l.piv])});
 if(R.head){R.head.g=grp(R.head.piv);rest(R.head.g,R.head.ball?R.head.ball.b:Math.min(...R.head.parts));if(R.head.ball)R.head.ball.g=R.head.g;R.head.parts.forEach(i=>home[i]=[R.head.g,R.head.piv])}
 for(const s of R.balls)if(s.up){s.g=new THREE.Group();s.g.position.copy(s.piv).sub(s.up.piv);s.up.g.add(s.g);rest(s.g,s.b);s.sub.forEach(i=>home[i]=[s.g,s.piv]);const l=R.limbs.find(l=>l.parts.includes(s.b));if(l)l.sub.push(s)}
 R.O=O;
 parts.forEach((p,i)=>{const m=p.g&&R.hand?.[i]!=null?gripAll(partMesh(p.t,p.c),p,parts,B[R.hand[i]]):seat(partMesh(p.t,p.c),p),[g,o]=home[i];m.position.sub(o);g.add(m);m.userData.i=i;R.mesh[i]=m;if(m.userData.spin)R.spins.push(m.userData.spin);const j=job(p);if(j=='jet')R.jets.push(m);if(PRESSY.includes(j)&&when(p)=='press')R.press.add(j);if(GUNK.includes(j))(R.guns[j]??=[]).push({i,m,w:when(p),a:p.do?.a,s:p.do?.s??1,limb:R.limbs.find(l=>l.parts.includes(i))})});
 home.forEach(([g],i)=>R.segOf[i]=g==torso?null:g);R.homeG=home.map(h=>h[0]);R.hinges=[];R.mesh.forEach((m,i)=>{const h=m.userData.hinge;if(h){rest(h,i);R.segOf[i]=h;R.hinges.push(h)}});
 if(!Object.keys(R.guns).some(k=>D[k].melee))for(const l of R.limbs)if(l.kind=='arm'){const i=l.parts.reduce((a,i)=>B[i].y0<B[a].y0?i:a);(R.guns.fist??=[]).push({i,m:R.mesh[i],w:'press',s:1,limb:l});R.press.add('fist')}
 R.wheels=R.spins.filter(s=>parts[s.parent.userData.i].t=='wheel');R.saws=R.spins.filter(s=>parts[s.parent.userData.i].t=='saw');return R}
/* s: walk 0..1, t: time, swing 0..1 */
const _a=new THREE.Quaternion(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),bend=(g,x,z=0,keep=1)=>{g.quaternion.setFromEuler(_e.set(x,0,z));if(keep)g.quaternion.multiply(g.userData.rest)};
function rests(R){for(const l of R.limbs){bend(l.g,0);l.sub.forEach(s=>bend(s.g,0))}if(R.head)bend(R.head.g,0)}
function pose(R,o){const{t,walk=0,fly=0,swing=0,aim=0,look=0,dance=0,ready=0,rec=0,dt=.016}=o,roll=R.stats.wheels>0,w=R.stats.legs&&!roll?walk:0;
 for(const l of R.limbs){const n=l.sub.length;if(l.kind=='leg'){const x=roll?0:Math.sin(t*9+l.ph)*(n?.55:.62)*w*(1-fly)-(n?fly*.35:-fly*.3),k=n?Math.max(0,Math.cos(t*9+l.ph))*.95*w*(1-fly)+fly*.8:0;bend(l.g,x,0,0);l.sub.forEach((s,i)=>bend(s.g,i==0&&n>1||n==1&&R.parts[s.b].t!='ankle'?k:-(x+k)*.6,0,0))}
  else{const guns=Object.keys(R.guns).filter(k=>R.guns[k].some(g=>g.limb==l&&!g.gone)),melee=guns.some(k=>D[k].melee),hit=melee?Math.sin(swing*Math.PI):0,gun=n&&guns.some(k=>!D[k].melee&&k!='shield')?aim:0;
   bend(l.g,Math.sin(t*9+(l.side>0?Math.PI:0))*.4*walk*(1-aim)-hit*1.900-gun*.5-dance*(2.500+Math.sin(t*10+l.side)*.4),l.side*(fly*.22+Math.sin(t*2)*.02+dance*.15));l.sub.forEach((s,i)=>bend(s.g,-.35*walk+hit*.5-dance*.3,0));const gunny=ready>.01&&!dance&&!hit&&l.holds?.some(i=>{const j=job(R.parts[i]);return GUNK.includes(j)&&!D[j].melee&&R.mesh[i].parent==R.homeG?.[i]});if(gunny){const top=n?-1.300:-1.520;l.g.quaternion.slerp(_a.setFromEuler(_e.set(top-aim*.08-rec*.3,-l.side*.12,0)),ready);l.sub.forEach(s=>s.g.quaternion.slerp(_a.setFromEuler(_e.set(-.24,0,0)),ready))}}}
 R.torso.position.y=(w?Math.abs(Math.sin(t*9))*.22*w*(1-fly):0)+(!R.stats.legs&&!roll?Math.abs(Math.sin(t*8))*.9*walk:0)+dance*Math.abs(Math.sin(t*8))*.8-(R.drop||0);
 R.torso.rotation.x=fly*.16+walk*.05-rec*.09;R.torso.rotation.z=Math.sin(t*9)*.03*w;R.torso.rotation.y=dance*Math.sin(t*5)*.4;
 if(R.head){_e.set(0,look+Math.sin(t*1.300)*.14,0);R.head.g.quaternion.setFromEuler(_e).multiply(R.head.g.userData.rest)}
 for(const s of R.wheels)s.rotation.x+=walk*dt*11;for(const s of R.saws)s.rotation.x+=dt*(swing?34:5)}

/* ---------- robots from a recipe: starters, surprise robots and photo robots ---------- */
const HANDS=['blaster','laser','rocket','sword','saw','glove'];
function cook(r){const out=[],col=(c,f)=>COL[c]?c:f,A=(t,x,y,z,c,ro=0)=>out.push({t,x,y,z,r:ro,c});
 const bw=[2,4,6].includes(+r.bodyWidth)?+r.bodyWidth:4,bh=clamp(Math.round(r.bodyHeight||3),1,5),lh=clamp(Math.round(r.legHeight??2),0,5);
 const bc=col(r.bodyColor,'red'),lc=col(r.legColor,'gray'),fc=col(r.footColor,'black'),ac=col(r.armColor,bc),sc=col(r.shoulderColor,'black'),hc=col(r.headColor,'yellow');
 let y=0;const wide=(c)=>A({2:'p42',4:'p62',6:'p82'}[bw],-(bw+2)/2,y,-1,c);
 if(r.base=='wheels'){for(const x of[-(bw+2)/2,bw/2])A('wheel',x,0,-1,fc);y=6;wide(lc);y++}
 else{const lw=bw==2?1:2,xs=bw==6?[-3,1]:[-lw,0];
  if(r.base=='spring'&&lw==2){xs.forEach(x=>A('spring',x,0,-1,fc));y=4}else if(lw==2){xs.forEach(x=>A('foot',x,0,-1,fc));y=2}
  for(let i=0;i<Math.max(lh,lw==1?1:0);i++,y+=3)xs.forEach(x=>lw==2?A('b22',x,y,-1,lc):A('b21',x,y,-1,lc,1));
  A(bw==2?'p22':bw==4?'p42':'p62',-bw/2,y,-1,sc);y++}
 const y0=y;for(let i=0;i<bh;i++,y+=3){if(bw==6){A('b32',-3,y,-1,bc);A('b32',0,y,-1,bc)}else A(bw==2?'b22':'b42',-bw/2,y,-1,bc)}
 if(r.chest=='core')A('core',-1,y-(bh>1?5:3),1,bc);if(r.chest=='teeth')A('grin',-1,y-(bh>1?5:3),1,bc);
 const sh=y;wide(sc);y++;
 let al=clamp(Math.round(r.armLength??2),0,4);
 for(const[s,h]of[[-1,r.rightHand],[1,r.leftHand]]){const H=D[h]?h:'',need=H&&H!='shield'?D[H].h:0;let n=al;const fl=r.base=='wheels'?y0:1;while(n>1&&sh-n*3-need<fl)n--;if(!n&&!need)continue;let yy=sh;const x=s<0?-bw/2-1:bw/2;
  for(let i=0;i<Math.max(n,1);i++){yy-=3;A('b21',x,yy,-1,ac,1)}
  if(H=='shield')A('shield',x-1,Math.max(0,yy-2),1,col(r.shieldColor,hc));else if(H&&yy-need>=(r.base=='wheels'?y0:0)){const w=D[H].w;A(H,s<0?x+1-w:x,yy-need,-1,sc=='black'&&H=='glove'?hc:hc)}}
 A(r.eyes=='visor'?'visor':'eyes',-1,y,0,hc);A('b21',-1,y,-1,hc);y+=3;
 const top=r.top||'plate';if(top=='dome')A('d22',-1,y,-1,hc);else{A('p22',-1,y,-1,sc);y++;if(top=='antenna')A('ant',0,y,-1,hc);if(top=='horns'){A('c11',-1,y,-1,hc);A('c11',0,y,-1,hc)}}
 const by=Math.max(y0,sh-6);if(r.back=='jet'||r.back=='both')A('jet',-1,by,-2,hc);if(r.back=='wings')A('wings',-3,Math.max(y0,sh-5),-2,hc);if(r.back=='both')A('wings',-3,by,-3,hc);
 return tidy(out)}
/* slim robots with ball joints, like the ones built on the kitchen table */
const rot=(x,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,0,z)).toArray().map(v=>+v.toFixed(4));
function cookBall(r){const out=[],col=(c,f)=>COL[c]?c:f,A=(t,x,y,z,c,ro=0,q)=>out.push({t,x,y,z,r:ro,c,...(q?{q}:{})});
 const bc=col(r.bodyColor,'red'),bk=col(r.backColor,bc),lc=col(r.legColor,'blue'),fc=col(r.footColor,'teal'),ac=col(r.armColor,'red'),jc='iron',hc=col(r.headColor,'gray'),side=col(r.earColor,'black');
 for(const s of[-1,1]){const x=s*1.500,o=s>0?1:3;A('rp22',x-1,0,-1,fc);A('ankle',x-.5,1,-.5,'gray');A('p21',x-1,1,.5,jc);A('p21',x-1,2,.5,'gray');A('limbL',x-.5,3,-.5,jc,2);A(s<0?'pan1':'grille',x-.5,4,.5,r.real&&s<0?'navy':lc);A('limbL',x-.5,10,-.5,lc,o)}
 A('p22',-1,15,-1,jc);A('b22',-1,16,-1,bc);A('vent',-1,19,0,'gray');A('b21',-1,19,-1,jc);A('b42',-2,22,-1,bc);A('p42',-2,25,-1,jc);
 for(const s of[-1,1]){const x=s>0?1:-2;A('wedge',x,17,-1,jc,s>0?1:3);A('grille',x,20,1,'gray');A('gtile',x,26,-1,jc)}
 A('slant',-1,15,-2,bk,2);A('thick',-1,18,-2,bk,2);if(!(r.back=='tank'||r.cannon))A('slantU',-1,23,-2,bk,2);
 for(const s of[-1,1]){const x=s>0?2:-3,o=s>0?1:3;A('limbL',x,18,-.5,ac,o,rot(0,s*(s>0?.95:1.150)));A('limbL',x,11,-.5,ac,o,rot(-.15,-s*.42));const h=s>0?r.leftHand:r.rightHand;if([...HANDS,'shield'].includes(h)){const w=D[h].w;if(h=='shield')A(h,x-1,12,.5,hc);else A(h,w==2&&s<0?x-1:x,11-D[h].h,-1,hc)}}
 A('neck',-.5,26,-.5,'gray',0);
 for(const y of[28,31,34])A('b21',-1,y,-1,jc);
 if(r.eyes&&r.eyes!='studs'){A('b21',-1,28,0,hc);A(r.eyes=='visor'?'visor':'eyes',-1,31,0,hc);A('b21',-1,34,0,hc)}else{A('sface',-1,28,0,hc);A('p21',-1,36,0,hc)}
 A('tube',-1,28,-2,jc,2);if(r.real){A('pan3',-2,29,-1,side,3);A('pan1',1,32,-1,side,1);A('pan21',1,28,-.5,'gray',1)}else{A('pan3',-2,29,-.5,side,3);A('pan3',1,29,-.5,side,1)}
 const top=r.top;if(top=='cap')A('cap',-1,37,-1,side);else if(top=='dome')A('d22',-1,37,-1,hc);else{A('p22',-1,37,-1,hc);if(top=='antenna')A('ant',0,38,-1,hc);if(top=='horns'){A('c11',-1,38,-1,hc);A('c11',0,38,-1,hc)}}
 if(r.back=='tank'||r.cannon){out.splice(out.findIndex(p=>p.t=='thick'),1);A('tank',-2,22,-2,hc,2);A('nozzle',-1.500,17,-2,'clear',2);if(r.cannon){A('b11',2,23,-2,hc);A('cannon',2,26,-2,hc)}}
 else if(r.back=='jet'){out.splice(out.findIndex(p=>p.t=='thick'),1);A('jet',-1,18,-2,hc)}
 if(r.real){A('dot',3,20,-.5,'blue',1);A('dot',-3,12,-.5,'white',3);out[out.length-1].v=1;A('armor',2,10,-.5,'white',1);out[out.length-1].v=1}
 return tidy(out)}
/* the backpack robot */
function pack(){const out=[],A=(t,x,y,z,c,ro=0,q)=>out.push({t,x,y,z,r:ro,c,...(q?{q}:{})}),I='iron',g='gray';
 for(const s of[-1,1]){const x=s*1.500,o=s>0?1:3,a=s<0;A('rp22',x-1,0,-1,'black');A('ankle',x-.5,1,-.5,g);A('p21',x-1,1,.5,a?g:I);A('p21',x-1,2,.5,g);A('limbL',x-.5,3,-.5,I,2);A('pan11',x-.5,6,.5,a?'cyan':'blue');A('curve',x-.5,3,.5,a?'orange':'cyan');A('limbL',x-.5,10,-.5,a?'cyan':'teal',o)}
 A('armor',2,10,-.5,I,1);out[out.length-1].v=1;A('grille',-3,10,-.5,'cyan',3);out[out.length-1].v=1;A('flat',-1,10,-.5,'cyan',1);A('flat',0,10,-.5,'blue',3);
 A('p22',-1,15,-1,I);A('p22',-1,16,-1,g);A('vent',-1,17,0,g);A('b21',-1,17,-1,I);A('p22',-1,20,-1,'brown');A('p22',-1,21,-1,I);A('b42',-2,22,-1,'black');A('p42',-2,25,-1,I);
 for(const x of[-2,1]){A('wedge',x,17,-1,'black',x>0?1:3);A('gtile',x,26,-1,g)}
 A('tile',-2,22,1,'orange');A('tile',0,22,1,g);A('slant',-2,19,1,'black');A('slant',0,19,1,'maroon');
 A('tank',-2,22,-2,g,2);A('b11',2,23,-2,g);A('cannon',2,26,-2,g);A('pan11',3,20,-2,'orange',1);A('fin',2,14,-2,'red',2);A('bar',2,22,-3,'black',2);A('rings',0,19,-3,I,2);A('nozzle',-1.500,17,-2,'clear',2,rot(0,.85));
 A('limbL',-3,18,-.5,g,3,rot(-.35,-.2));A('limbS',-3,11,-.5,I,3,rot(-.3,.14));A('dot',-4,20,-.5,'white',3);
 A('limb2',2,18,-.5,'brown',1,rot(-.45,1.050));A('limbS',2,11,-.5,I,1,rot(-.3,-.85));
 A('neck',-.5,26,-.5,g);A('sface',-1,28,0,'black');A('tube',-1,28,-1,'brown',2);return tidy(out)}
/* keep only parts that fit without bumping */
function tidy(l){const out=[];for(const p of l||[]){if(!D[p?.t])continue;const hf=v=>Math.round(+v*2)/2||0,q={t:p.t,x:hf(p.x),y:Math.max(0,Math.round(+p.y)||0),z:hf(p.z),r:(Math.round(+p.r)||0)&3,c:COL[p.c]?p.c:'red'};if(Array.isArray(p.q)&&p.q.length==4&&p.q.every(Number.isFinite)&&Math.abs(Math.hypot(...p.q)-1)<.05)q.q=p.q.map(Number);if(p.v)q.v=1;if(p.j>0)q.j=p.j|0;if(p.g&&(p.g.s==1||p.g.s==-1)){q.g={s:p.g.s};if(p.g.f)q.g.f=1;if(Array.isArray(p.g.q))q.g.q=p.g.q}if(p.do&&JOBS[p.do.k])q.do={k:p.do.k,w:WHEN[p.do.w]?p.do.w:'press',a:SHOTS.includes(p.do.a)?p.do.a:'ball',s:clamp(+p.do.s|0,0,2)};const b=box(q);if(Math.abs(q.x)>14||Math.abs(q.z)>14||q.y>70)continue;if(q.g||!out.some(o=>hits(box(o),b)))out.push(q);if(out.length>=300)break}return heldLast(out)}
const CAP={id:'cap',name:'Cap',brain:'near',ammo:'ball',starter:true,parts:cookBall({real:1,backColor:'white',top:'cap'})};
const PACK={id:'pack',name:'Pack',brain:'far',ammo:'ball',starter:true,parts:pack()};
const START=[CAP,PACK,...[
 ['Red Rover',{base:'legs',bodyWidth:4,bodyHeight:3,legHeight:2,bodyColor:'red',legColor:'gray',footColor:'red',armColor:'red',shoulderColor:'black',headColor:'yellow',armLength:2,leftHand:'blaster',rightHand:'glove',back:'jet',chest:'core',top:'antenna'},'near'],
 ['Blue Bolt',{base:'wheels',bodyWidth:4,bodyHeight:2,bodyColor:'blue',legColor:'black',footColor:'cyan',armColor:'white',shoulderColor:'blue',headColor:'cyan',armLength:1,leftHand:'laser',rightHand:'shield',eyes:'visor',top:'plate'},'far'],
 ['Chomper',{base:'legs',bodyWidth:6,bodyHeight:3,legHeight:2,bodyColor:'green',legColor:'green',footColor:'black',armColor:'lime',shoulderColor:'black',headColor:'lime',armLength:2,leftHand:'saw',rightHand:'saw',top:'horns',chest:'core'},'near'],
 ['Sky Wasp',{base:'spring',bodyWidth:4,bodyHeight:2,legHeight:1,bodyColor:'yellow',legColor:'black',footColor:'yellow',armColor:'black',shoulderColor:'black',headColor:'orange',armLength:1,leftHand:'rocket',rightHand:'blaster',back:'both',top:'antenna'},'sky'],
 ['Tiny Tim',{base:'legs',bodyWidth:2,bodyHeight:2,legHeight:2,bodyColor:'purple',legColor:'white',footColor:'white',armColor:'purple',shoulderColor:'orange',headColor:'orange',armLength:1,leftHand:'sword',rightHand:'blaster',top:'dome',back:'jet'},'near']
].map(([name,r,brain],i)=>({id:'start'+i,name,parts:cook(r),brain,ammo:['ball','ball','ball','fire','zap'][i],starter:true}))];
const solid=parts=>{const l=understand(parts).loose||[];return parts.filter((_,i)=>!l.includes(i))};
const pick=a=>a[Math.random()*a.length|0];
function surprise(){const c=()=>pick(Object.keys(COL).slice(0,11)),a=c(),b=c();return cook({base:pick(['legs','legs','wheels','spring']),bodyWidth:pick([2,4,4,6]),bodyHeight:pick([2,3,4]),legHeight:pick([1,2,3]),bodyColor:a,legColor:pick([a,b,'gray']),footColor:b,armColor:pick([a,b]),shoulderColor:pick(['black',b]),headColor:b,armLength:pick([1,2,3]),leftHand:pick([...HANDS,'shield']),rightHand:pick([...HANDS,'shield']),back:pick(['','jet','wings','both']),chest:pick(['','core']),top:pick(['dome','plate','antenna','horns']),eyes:pick(['eyes','visor'])})}
