import * as T from 'three'

// Four layers of a system, with one request going down to the database and coming back.
export function startStack(box){const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const gl=new T.WebGLRenderer({antialias:true,alpha:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));gl.outputEncoding=T.sRGBEncoding;box.append(gl.domElement);
 const scene=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,.1,60),all=new T.Group;scene.add(all);cam.position.set(9,8.2,9);cam.lookAt(0,0,0);scene.add(new T.AmbientLight(0xffffff,.55));
 const sun=new T.DirectionalLight(0xffffff,.75);sun.position.set(2,9,5);scene.add(sun);
 const S=4.6,D=.2,r=.28,sh=new T.Shape,h=S/2;sh.moveTo(-h+r,-h);sh.lineTo(h-r,-h);sh.absarc(h-r,-h+r,r,-Math.PI/2,0);sh.lineTo(h,h-r);sh.absarc(h-r,h-r,r,0,Math.PI/2);sh.lineTo(-h+r,h);sh.absarc(-h+r,h-r,r,Math.PI/2,Math.PI);sh.lineTo(-h,-h+r);sh.absarc(-h+r,-h+r,r,Math.PI,Math.PI*1.5);
 const slab=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:12});slab.rotateX(-Math.PI/2);
 const face=draw=>{const c=document.createElement('canvas');c.width=c.height=1024;
 const g=c.getContext('2d'),R=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},t=(s,x,y,z,f='#fff',a='left',w=600)=>{g.font=`${w} ${z}px "Hanken Grotesk",system-ui,sans-serif`;g.fillStyle=f;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)};draw(R,t,g);
 const x=new T.CanvasTexture(c);x.encoding=T.sRGBEncoding;x.anisotropy=8;return x};
 const a='#8fb0ff',m='#8b8b94',k='#2b2b31',faces=[
  face((R,t)=>{R(90,90,844,84,22,k);t('Store',124,133,40);t('Cart 3',900,133,36,m,'right',500);[[90,214],[526,214]].forEach(([x,y],i)=>{R(x,y,408,390,26,i?'#33333a':'#3a4d80');R(x+134,y+70,140,180,30,i?'#6a6a74':a);t(i?'Case':'Phone',x+30,y+334,38);t(i?'SAR 40':'SAR 200',x+378,y+334,34,'#d5d5db','right',500)});R(90,650,844,110,26,'#fff');t('Pay SAR 240',512,706,46,'#0a0a0b','center');R(90,800,400,120,26,k);R(526,800,408,120,26,k);t('العربية',290,860,40,m,'center',500);t('English',730,860,40,'#fff','center',500)}),
  face((R,t)=>{[['POST','/orders'],['POST','/orders/1042/payment'],['GET','/orders/1042'],['GET','/products']].forEach(([v,p],i)=>{const y=100+i*208;R(90,y,844,168,28,i===1?'#26345a':k);t(v,130,y+86,44,i===1?a:m);t(p,300,y+86,48,'#fff','left',500)})}),
  face((R,t)=>{R(90,110,844,470,48,'#26345a');R(150,190,130,96,18,a);t('5123  ••••  ••••  0008',150,400,54,'#fff','left',500);t('mada',874,240,52,'#fff','right');t('Amount checked',150,508,40,'#c3d2ff','left',500);R(90,630,844,130,30,k);t('Order 1042',130,696,46);t('Paid once',894,696,46,a,'right');R(90,794,844,130,30,k);t('Second tap',130,860,46);t('Same order',894,860,46,m,'right')}),
  face((R,t)=>{[['Orders','1042','Paid'],['Payments','1','SAR 240'],['Stock','Phone','1 held'],['Customers','Verified','By SMS'],['History','Every change','Kept']].forEach((q,i)=>{const y=90+i*172;R(90,y,844,148,24,i%2?'#202025':k);t(q[0],130,y+76,42);t(q[1],520,y+76,38,'#c9c9cf','left',500);t(q[2],894,y+76,38,m,'right',500)})})];
 const names=['Website and app','API','Payments','Database'],Y=[2.95,.98,-.98,-2.95],layers=names.map((n,i)=>{const g=new T.Group,side=new T.MeshStandardMaterial({color:0x232328,roughness:.55,metalness:.2,emissive:0x8fb0ff,emissiveIntensity:0}),top=new T.Mesh(new T.PlaneGeometry(S-.12,S-.12),new T.MeshBasicMaterial({map:faces[i],transparent:true}));top.rotation.x=-Math.PI/2;top.position.y=D+.03;g.add(new T.Mesh(slab,side),top);all.add(g);
 const e=document.createElement('span');e.textContent=n;box.append(e);return{g,side,e,v:0}});
 const line=new T.Mesh(new T.CylinderGeometry(.012,.012,1,8),new T.MeshBasicMaterial({color:0x4a4a52})),dot=new T.Mesh(new T.SphereGeometry(.1,24,16),new T.MeshBasicMaterial({color:0xffffff}));all.add(line,dot);
 const ptr={x:0,y:0},see={x:0,y:0};
 const move=e=>{if(e.pointerType==='mouse'){ptr.x=e.clientX/innerWidth*2-1;ptr.y=e.clientY/innerHeight*2-1}};addEventListener('pointermove',move);
 let W=1,H=1,time=0,last=0,vis=true;
 const v=new T.Vector3,ez=x=>x*x*(3-2*x);
 const frame=dt=>{time+=dt;see.x+=(ptr.x-see.x)*.05;see.y+=(ptr.y-see.y)*.05;all.rotation.y=see.x*.16+Math.sin(time*.35)*.05;all.rotation.x=see.y*.05;
  const q=(time*.62)%8,s=q<3.4?q/3.4*3:q<4.2?3:q<7.4?3-(q-4.2)/3.2*3:0,i=Math.min(2,Math.floor(s)),pos=calm?0:i+ez(s-i),y=Y[i]+(Y[i+1]-Y[i])*ez(s-i);
  dot.position.set(h+.02,y+D/2,h+.02);dot.visible=!calm;line.position.set(h+.02,D/2,h+.02);line.scale.y=Y[0]-Y[3];
  layers.forEach((l,j)=>{const on=calm?0:Math.max(0,1-Math.abs(pos-j)*2.4);l.v+=(on-l.v)*Math.min(1,dt*9);l.g.position.y=Y[j]+Math.sin(time*.7+j*.8)*.035;l.side.emissiveIntensity=l.v*.85;l.e.classList.toggle('on',calm||l.v>.45);v.set(h,l.g.position.y+D/2,-h).applyMatrix4(all.matrixWorld).project(cam);l.e.style.transform=`translate(${(v.x*.5+.5)*W+14}px,${(-v.y*.5+.5)*H-13}px)`});gl.render(scene,cam)};
 const size=()=>{W=box.clientWidth;H=box.clientHeight;
 const t=Math.max(4.75,3.5*H/(W-150));cam.top=t;cam.bottom=-t;
 const w=t*W/H,o=70*2*t/H;cam.left=-w+o;cam.right=w+o;cam.updateProjectionMatrix();gl.setSize(W,H);all.updateMatrixWorld();frame(0)};
 const ro=new ResizeObserver(size);ro.observe(box);size();let id=0;
 const seen=new IntersectionObserver(e=>vis=e.at(-1).isIntersecting);
 if(!calm){seen.observe(box);
 const loop=n=>{const dt=Math.min((n-last)/1000,.05);last=n;if(vis)frame(dt);id=requestAnimationFrame(loop)};id=requestAnimationFrame(loop)}
 return()=>{cancelAnimationFrame(id);seen.disconnect();ro.disconnect();removeEventListener('pointermove',move);gl.dispose()}
}
