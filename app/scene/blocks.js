// The 3D blocks behind the page. The same 512 blocks rebuild into a new shape for each
// [data-shape] section, in page order: cube, gates, dumbbell, org chart, ticket board, map, globe.
// Written for three 0.149: later versions rename the colour settings used below.
import * as THREE from 'three'

export function startBlocks(canvas) {
 const N=512,LIT=511,still=matchMedia('(prefers-reduced-motion: reduce)');
 const gl=new THREE.WebGLRenderer({canvas,antialias:true});
 gl.setPixelRatio(Math.min(devicePixelRatio,1.75));gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;gl.outputEncoding=THREE.sRGBEncoding;
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100),world=new THREE.Group();scene.background=new THREE.Color(0);scene.add(world);

 // Studio: soft light panels in a black room, seen only as reflections in the metal.
 const room=new THREE.Scene();room.background=new THREE.Color(0x050506);
 const panel=(x,y,z,w,h,v)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(v,v,v*1.04),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
 panel(0,9,2,9,5,9);panel(-9,2,4,2.5,9,6);panel(8,1,-5,3,10,5);panel(3,-8,5,8,2,1);panel(5,4,10,3,3,2);
 scene.environment=new THREE.PMREMGenerator(gl).fromScene(room,.035).texture;
 const sun=new THREE.DirectionalLight(0xffffff,1.2);sun.position.set(-4,8,6);scene.add(sun);

 // One block with softened edges.
 const s=.36,r=.07,sh=new THREE.Shape();
 sh.moveTo(-s+r,-s);sh.lineTo(s-r,-s);sh.quadraticCurveTo(s,-s,s,-s+r);sh.lineTo(s,s-r);sh.quadraticCurveTo(s,s,s-r,s);sh.lineTo(-s+r,s);sh.quadraticCurveTo(-s,s,-s,s-r);sh.lineTo(-s,-s+r);sh.quadraticCurveTo(-s,-s,-s+r,-s);
 const geo=new THREE.ExtrudeGeometry(sh,{depth:s*2,bevelEnabled:true,bevelThickness:.1,bevelSize:.1,bevelSegments:2,curveSegments:2});geo.center();
 const mesh=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:0xffffff,metalness:.92,roughness:.3}),N);
 mesh.frustumCulled=false;const grey=new THREE.Color(0x77787e),lit=new THREE.Color(0x1f4dff);
 for(let i=0;i<N;i++)mesh.setColorAt(i,i===LIT?lit:grey);world.add(mesh);
 const glow=new THREE.PointLight(0x3a63ff,0,5);world.add(glow);

 // Five shapes, all from the same 512 blocks: [x, y, z, size].
 const make=(fn,front)=>{const a=Array.from({length:N},(_,i)=>fn(i));if(front!=null){const t=a[LIT];a[LIT]=a[front];a[front]=t}return a};
 const cube=make(i=>[(i&7)-3.5,((i>>3)&7)-3.5,(i>>6)-3.5,1]);
 // Draw a shape as a list of cells; spare blocks hide inside it. The lit block sits front and right.
 const cells=(list,gap,size)=>{let f=0;list.forEach((c,i)=>{if(c[2]*2+c[0]*.3+c[1]*.2>list[f][2]*2+list[f][0]*.3+list[f][1]*.2)f=i});const lit=list.splice(f,1)[0];
  return Array.from({length:N},(_,i)=>{const c=i===LIT?lit:list[i]||list[i%list.length];return[c[0]*gap,c[1]*gap,c[2]*gap,i===LIT||i<list.length?size:.0001]})};
 const box=(l,x,y,z,w,h,d)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)for(let k=0;k<d;k++)l.push([x+i-(w-1)/2,y+j-(h-1)/2,z+k-(d-1)/2])};
 const disc=(l,x,q)=>{for(let y=-5;y<6;y++)for(let z=-5;z<6;z++)if(y*y+z*z<=q)l.push([x,y,z])};
 const bell=[];for(let x=-4;x<5;x++)disc(bell,x,1);for(const s of[-1,1]){for(const x of[5,6,7])disc(bell,x*s,20);disc(bell,8*s,5)}
 const org=[];box(org,0,8,0,4,4,4);for(const x of[-7,7])box(org,x,0,0,4,4,4);for(const x of[-10.5,-3.5,3.5,10.5])box(org,x,-8,0,4,4,4);
 box(org,0,4,0,15,1,1);box(org,0,5.2,0,1,1,1);for(const x of[-7,7]){box(org,x,2.8,0,1,1,1);box(org,x,-4,0,8,1,1);box(org,x,-2.8,0,1,1,1)}for(const x of[-10.5,-3.5,3.5,10.5])box(org,x,-5.2,0,1,1,1);
 const board=[];[5,3,4,2].forEach((n,c)=>{for(let k=0;k<n;k++)box(board,(c-1.5)*7.4,8-k*4,0,5,3,2)});
 const dumbbell=cells(bell,.56,.56),tree=cells(org,.42,.42),kanban=cells(board,.42,.42);
 const map=make(i=>[((i%32)-15.5)*.42,0,((i>>5)-7.5)*.62,.42],18+32*8);
 const globe=make(i=>{const y=1-2*(i+.5)/N,q=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*q*4,y*4,Math.sin(a)*q*4,.46,-a]},150);
 // Five gates in a row; the lit block is the request that travels through them.
 const GX=[-8.4,-4.2,0,4.2,8.4],gates=make(i=>[0,0,0,.0001]);{let n=0;GX.forEach(x=>{for(let y=-4;y<5;y++)for(let z=-4;z<5;z++)if(Math.max(Math.abs(y),Math.abs(z))===4)for(const d of[-.3,.3])gates[n++]=[x+d,y*.6,z*.6,.58]});for(;n<N;n++)gates[n]=[GX[n%5],2.4,0,.0001];gates[LIT]=[-11.4,0,0,1.15]}
 const btn=document.getElementById('send'),steps=[...document.querySelectorAll('.stages li')],tint=new THREE.Color();let go=-1,shown=-1,tinted=false;
 const stage=n=>{if(n===shown)return;shown=n;steps.forEach((e,i)=>e.classList.toggle('on',i<n))};
 btn.hidden=still.matches;btn.addEventListener('click',()=>go=0);
 const F=[cube,gates,dumbbell,tree,kanban,map,globe];
 const pose=[[.5,-.72],[.2,-.72],[.3,-.55],[.18,-.5],[.12,-.52],[.72,-.55],[.15,0]],spin=[.12,.05,.05,.05,.05,.04,.14],zoom=[.9,.62,.98,.92,.9,.74,1],zoomS=[.7,.5,.7,.72,.66,.6,.86];
 const seed=Array.from({length:N},(_,i)=>{const h=n=>{const v=Math.sin(i*n)*43758.5453;return v-Math.floor(v)};return[h(12.98),h(78.23),h(39.42),h(93.98)]});

 const secs=[...document.querySelectorAll('[data-shape]')];let mids=[],small=false,shift=.21;
 const clamp=v=>v<0?0:v>1?1:v,ease=v=>v*v*(3-2*v);
 const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;small=w<=800;gl.setSize(w,h,false);cam.aspect=w/h;
  cam.position.set(0,0,small?Math.max(31,18.5/cam.aspect)*(h<740?1.2:1):Math.max(26,45/cam.aspect));
  if(small)cam.setViewOffset(w,h,0,h*.22,w,h);else cam.setViewOffset(w,h,-w*shift,0,w,h);
  cam.updateProjectionMatrix();mids=secs.map(e=>e.offsetTop+e.offsetHeight/2);fade()};
 // Where we are between two shapes; each one holds while its text is centred.
 const target=()=>{const y=scrollY+innerHeight/2;if(y<=mids[0])return 0;for(let i=0;i<mids.length-1;i++)if(y<mids[i+1])return i+ease(clamp(((y-mids[i])/(mids[i+1]-mids[i])-.22)/.56));return mids.length-1};

 // On phones the text fades out just before it reaches the blocks above it.
 const fade=()=>{for(const e of secs){const d=e.firstElementChild,y=innerHeight*.41-d.getBoundingClientRect().top,m=small?`linear-gradient(#0000 ${y}px,#000 ${y+innerHeight*.05}px)`:'';d.style.webkitMaskImage=m;d.style.maskImage=m}};
 addEventListener('scroll',fade,{passive:true});

 const ptr={x:0,y:0,on:0},look={x:0,y:0},ray=new THREE.Raycaster(),face=new THREE.Plane(),hit=new THREE.Vector3(),away=new THREE.Vector3(),v2=new THREE.Vector2();
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;ptr.x=e.clientX/innerWidth*2-1;ptr.y=1-e.clientY/innerHeight*2;ptr.on=1});
 document.documentElement.addEventListener('pointerleave',()=>ptr.on=0);
 const o=new THREE.Object3D();let t=0,time=0,intro=still.matches?1:0,turn=0,push=0,prev=0;
 const mix=(a,b,k)=>a+(b-a)*k;
 const seen=()=>secs.some(e=>{const q=e.getBoundingClientRect();return q.bottom>0&&q.top<innerHeight});
 const frame=now=>{if(!seen()){prev=now;return}
  const dt=Math.min((now-prev)/1000,.05);prev=now;const calm=still.matches,goal=target();
  if(calm){t=Math.round(goal);intro=1}else{t+=(goal-t)*(1-Math.exp(-dt*7));time+=dt;intro=Math.min(1,intro+dt/2.2)}
  const a=Math.min(Math.floor(t),5),f=t-a,A=F[a],B=F[a+1];
  if(!calm){turn+=dt*mix(spin[a],spin[a+1],f);look.x+=(ptr.x*ptr.on-look.x)*.05;look.y+=(ptr.y*ptr.on-look.y)*.05;push+=(ptr.on-push)*.06}
   // The request: it pauses at each gate, and the gate it has passed stays lit.
  const G=a===0?f:a===1?1-f:0;if(calm){stage(5);go=6}else{if(G<.05)go=-1;else if(go<0&&G>.9)go=0;if(go>=0)go=Math.min(6,go+dt/.85);stage(go>=6?5:Math.floor(Math.max(0,go)+.12))}
  const u=Math.max(0,go),at=[-11.4,...GX,11.4],si=Math.min(5,Math.floor(u)),px=mix(at[si],at[si+1],ease(clamp(u-si)));
  if(G>0||tinted){for(let i=0;i<320;i++){const w=gates[i][0]-px,h=G*Math.max(Math.exp(-w*w*1.1),go>0&&w<0?.5:0);mesh.setColorAt(i,tint.copy(grey).lerp(lit,h))}mesh.instanceColor.needsUpdate=true;tinted=G>0}
  const off=mix(a===1?0:.21,a===0?0:.21,f);if(!small&&off!==shift){shift=off;const w=canvas.clientWidth,h=canvas.clientHeight;cam.setViewOffset(w,h,-w*off,0,w,h)}
  // Wide shapes sway instead of turning all the way round.
  const wide=k=>k>0&&k<6?1:0,sway=mix(wide(a),wide(a+1),f),full=turn%(Math.PI*2);
  world.rotation.x=mix(pose[a][0],pose[a+1][0],f)-look.y*.18;
  world.rotation.y=mix(pose[a][1],pose[a+1][1],f)-(small?G*.2:0)+look.x*.3+mix(full>Math.PI?full-Math.PI*2:full,Math.sin(time*.3)*(.22-G*.14),sway);
  const zs=small?zoomS:zoom;world.scale.setScalar(mix(zs[a],zs[a+1],f));world.updateMatrixWorld();
  let near=false;if(push>.01&&!small){v2.set(ptr.x,ptr.y);ray.setFromCamera(v2,cam);face.setFromNormalAndCoplanarPoint(cam.getWorldDirection(away),world.position);near=!!ray.ray.intersectPlane(face,hit);if(near)world.worldToLocal(hit)}
  const home=map[LIT];
  for(let i=0;i<N;i++){
   const p=A[i],q=B[i],d=seed[i],k=ease(clamp(f*1.7-d[0]*.7)),m=Math.sin(k*Math.PI);
   let x=mix(p[0],q[0],k),y=mix(p[1],q[1],k),z=mix(p[2],q[2],k),g=mix(p[3],q[3],k);
   x+=(d[1]-.5)*5*m;y+=(d[2]-.5)*5*m;z+=(d[3]-.5)*5*m;
   const c=(a===0?1-k:0);if(c){const w=Math.max(0,Math.sin(time*.9+(cube[i][0]+cube[i][1]*1.3+cube[i][2])*.42))**6*.55*c;x+=x/3.5*w;y+=y/3.5*w;z+=z/3.5*w}
   if(G&&i<320){const w=gates[i][0]-px,b=1+.16*G*Math.exp(-w*w*1.1);y*=b;z*=b}if(G&&i===LIT){x+=(px+11.4)*k*(a===0?1:0)+(a===1?(px+11.4)*(1-k):0)}
   const n=a===4?k:a===5?1-k:0;if(n){const e=Math.hypot(map[i][0]-home[0],map[i][2]-home[2]);y+=n*(i===LIT?1.9:(Math.sin(e*1.7-time*2.6)*.5+.5)*1.7*Math.exp(-e*.22)-.4)}
   if(near){const dx=x-hit.x,dy=y-hit.y,dz=z-hit.z,l=Math.hypot(dx,dy,dz)||1,w=Math.exp(-l*l/5)*1.3*push;x+=dx/l*w;y+=dy/l*w;z+=dz/l*w}
   const e=1-(1-clamp(intro*1.8-d[0]*.8))**4;if(e<1){const u=1+(1-e)*(2+d[1]*4);x*=u;y=y*u+(1-e)*(d[2]-.5)*10;z*=u;g*=e}
   o.position.set(x,y,z);o.rotation.set(m*d[1]*4,mix(p[4]||0,q[4]||0,k)+m*d[2]*4+(1-e)*4,0);o.scale.setScalar(Math.max(g,.0001));o.updateMatrix();mesh.setMatrixAt(i,o.matrix);
   if(i===LIT){glow.position.set(x*1.12,y*1.12+.3,z*1.12);glow.intensity=2.2*e}
  }
  mesh.instanceMatrix.needsUpdate=true;gl.render(scene,cam)};
 const run=()=>gl.setAnimationLoop(still.matches||document.hidden?null:frame),once=()=>{if(still.matches)frame(0)};
 size();run();once();
 new ResizeObserver(()=>{size();once()}).observe(document.body);addEventListener('resize',()=>{size();once()});addEventListener('scroll',once,{passive:true});
 document.addEventListener('visibilitychange',run);still.addEventListener('change',()=>{run();once()});
}
