import {useEffect,useRef,useState} from 'react'

// wall: 0 back, 1 left, 2 right. x = position along that wall. cuts = product part of each photo [left,top,right,bottom]
export const SERVICES=[
 {id:'mural',name:'Mural Art',wall:0,x:0,names:["Lotus pond", "Earth waves", "Misty lake", "Cranes and blossoms", "Golden tree"],cuts:[[.5,.03,1,.62],[.2,.12,.78,.62],[.18,.04,.82,.82],[.3,.12,.74,.66]]},
 {id:'wallpaper',name:'Wallpaper',wall:2,x:2,names:["3D geometry", "Rose trellis", "Jungle leaves", "Grass cloth", "Blue waves"],cuts:[[0,0,1,.5],[.55,.15,.98,.62],[0,.1,.36,.55]]},
 {id:'handmade',name:'Handmade Art',wall:0,x:-4,names:["Rooted tree", "Lotus relief", "Thread art", "Blossom painting", "Mandala"],cuts:[[.05,.1,.75,.62],[0,.05,1,.9],[.1,.05,.95,.78],[0,.08,1,.7]]},
 {id:'machine',name:'Machine Art',wall:0,x:4,names:["Walnut inlay", "Layered mountains", "Deco circles"],cuts:[]},
 {id:'curtains',name:'Curtains',wall:1,x:2,names:["Beige drape", "Damask print", "White sheer", "Rust stripes"],cuts:[[.2,.08,.95,.72],[.12,0,.88,.85],[.08,.03,.92,.95]]},
 {id:'statues',name:'Statues',wall:1,x:-2,names:["Infinity sculpture", "Ganesha", "Classic bust", "Wood and gold face"],cuts:[[.05,.05,.95,.9],[.18,.08,.82,.97],[.05,.2,.95,.9]]},
 {id:'blinds',name:'Blinds',wall:2,x:-2,names:["Wooden blinds", "Zebra blinds", "Vertical blinds", "Roman blinds", "Bamboo blinds"],cuts:[[.12,.14,.92,.72],[.3,.08,.8,.75],[.05,.08,.95,.58]]},
]
const COLOURS=[['Cream','#f3ead9'],['Gold','#d3ae60'],['Maroon','#8e2a3c'],['Ivory','#fbf8ef'],['Emerald','#2f7a63'],['Sky','#b9d6e8'],['Charcoal','#4a4644']]
const initial=()=>Object.fromEntries(SERVICES.map(s=>[s.id,{d:0,c:0}]))

let threePromise
export const loadThree=()=>threePromise||(threePromise=new Promise((ok,no)=>{
 if(window.THREE)return ok(window.THREE)
 const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
 s.onload=()=>ok(window.THREE);s.onerror=no;document.head.appendChild(s)}))

function build(T,el,isActive){
 const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(Math.min(devicePixelRatio||1,2));gl.outputEncoding=T.sRGBEncoding
 const cv=gl.domElement;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y';el.appendChild(cv)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,100);scene.background=new T.Color('#17262d')
 const mat=c=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.85})
 const add=(p,geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o}
 const box=(p,w,h,d,m,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z)
 const wood=mat('#7a4a2a'),gold=mat('#b98a2e'),sofa=mat('#efe6d2'),red=mat('#8e1433'),leaf=mat('#2f6b3a')
 const planks=['#a8744a','#946038','#b58255'].map(mat)
 for(let i=0;i<24;i++)box(scene,.49,.1,8,planks[i%3],-5.75+i*.5,-.05,0)
 const walls=[[0,-4,0],[-6,0,Math.PI/2],[6,0,-Math.PI/2],[0,4,Math.PI]].map(([x,z,r])=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;scene.add(g);return g})
 add(walls[3],new T.PlaneGeometry(12,4),mat(COLOURS[0][1]),0,2,0)
 const zones={}
 const sc=document.createElement('canvas');sc.width=sc.height=128;const x2=sc.getContext('2d');x2.shadowColor='rgba(0,0,0,.7)';x2.shadowBlur=14;x2.fillStyle='rgba(0,0,0,.35)';x2.fillRect(15,15,98,98)
 const shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false}) // soft wall shadow, no frame
 for(const s of SERVICES){
  const g=walls[s.wall],w=4,wm=mat(COLOURS[0][1])
  add(g,new T.PlaneGeometry(w,4),wm,s.x,2,0)
  box(g,w,.14,.08,wood,s.x,.07,.04)
  const rim=add(g,new T.PlaneGeometry(1,1),shade,s.x,2.52,.035),pm=new T.MeshBasicMaterial(),pic=add(g,new T.PlaneGeometry(1,1),pm,s.x,2.62,.09)
  rim.visible=pic.visible=false
  if(s.id==='statues')box(g,1.8,.95,.9,wood,s.x,.48,.34)
  zones[s.id]={wm,pm,rim,pic}
 }
 // furniture
 box(scene,5,.03,3.2,red,0,.02,-.8)
 box(scene,3,.45,1,sofa,0,.4,-3);box(scene,3,.65,.25,sofa,0,.95,-3.5);[-1.6,1.6].forEach(x=>box(scene,.25,.75,1,sofa,x,.55,-3))
 ;[-2.7,2.7].forEach(x=>{const c=new T.Group();c.position.set(x,0,-.8);c.rotation.y=x<0?1.2:-1.2;scene.add(c);box(c,.9,.25,.8,red,0,.5,0);box(c,.9,.7,.18,red,0,.95,-.35);[-.35,.35].forEach(a=>[-.3,.3].forEach(b=>box(c,.07,.4,.07,wood,a,.2,b)))})
 add(scene,new T.CylinderGeometry(.75,.75,.09,32),wood,0,.55,-1);add(scene,new T.CylinderGeometry(.1,.35,.5,16),gold,0,.27,-1)
 ;[-5.4,5.4].forEach(x=>{add(scene,new T.CylinderGeometry(.3,.22,.5,16),gold,x,.25,-3.4);for(let i=0;i<8;i++)add(scene,new T.SphereGeometry(.22,10,8),leaf,x+Math.sin(i*2.4)*.22,.7+i*.1,-3.4+Math.cos(i*2.4)*.22)})
 const amb=new T.AmbientLight('#fff',.75),sun=new T.DirectionalLight('#fff1dc',.45),lamp=new T.PointLight('#ffb45e',0,18)
 sun.position.set(3,6,8);lamp.position.set(0,3.4,0);scene.add(amb,sun,lamp)

 const cache={},loader=new T.TextureLoader(),want={}
 const tex=(s,d)=>cache[s.id+d]||(cache[s.id+d]=new Promise(ok=>loader.load(`/art/${s.id}${d}.${s.id==='statues'?'png':'jpg'}`,x=>{x.encoding=T.sRGBEncoding;x.anisotropy=gl.capabilities.getMaxAnisotropy();ok(x)})))
 let focus=null,zoom=1,yaw=0,pitch=.22,moving=true,raf,drag=null,pinch=0
 const pts=new Map(),target=new T.Vector3(0,1.7,-1.5),pos=new T.Vector3()
 // camera distance adapts to the screen shape, so phone and desktop both fit
 const frameOf=()=>{const k=Math.tan(25*Math.PI/180)*cam.aspect
  if(!focus)return {t:new T.Vector3(0,1.8,-1.8),dist:Math.max(10.5,6.3/k+5.6)}
  const s=SERVICES.find(x=>x.id===focus),g=walls[s.wall];g.updateMatrixWorld()
  return {t:g.localToWorld(new T.Vector3(s.x,2.35,0)),dist:Math.max(3.9,1.95/k)}}
 const look=id=>{focus=id;zoom=1;moving=true;const s=SERVICES.find(x=>x.id===id);yaw=s?walls[s.wall].rotation.y:0;pitch=s?.08:cam.aspect<1?.42:.24}
 const zoomBy=k=>{zoom=Math.min(1.7,Math.max(.45,zoom*k))}
 const gap=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 cv.onpointerdown=e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY};if(pts.size===2)pinch=gap()}
 cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(pts.size===2){const d=gap();if(d){zoomBy(pinch/d);pinch=d}return}
  yaw-=(e.clientX-drag.x)*.006;pitch=Math.min(.8,Math.max(0,pitch+(e.clientY-drag.y)*.004));drag={x:e.clientX,y:e.clientY};moving=false}
 cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);const p=[...pts.values()][0];if(p)drag={...p}}
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(el);size()
 let cur={yaw:0,pitch:.22,dist:0}
 let was=false
 const tick=()=>{raf=requestAnimationFrame(tick);if(!isActive()){was=false;return}
  const f=frameOf()
  if(!was){was=true;cur={yaw:yaw-1.2,pitch:.65,dist:f.dist*1.9}} // camera flies in on every visit
  const k=moving?.09:.25,turn=Math.atan2(Math.sin(yaw-cur.yaw),Math.cos(yaw-cur.yaw))
  cur.yaw+=turn*k;cur.pitch+=(pitch-cur.pitch)*k;cur.dist=cur.dist?cur.dist+(f.dist*zoom-cur.dist)*.12:f.dist;target.lerp(f.t,.1)
  pos.set(Math.sin(cur.yaw)*Math.cos(cur.pitch),Math.sin(cur.pitch),Math.cos(cur.yaw)*Math.cos(cur.pitch)).multiplyScalar(cur.dist).add(target)
  cam.position.copy(pos);cam.lookAt(target)
  // hide a wall when the camera goes behind it
  for(const g of walls)g.visible=(pos.x-g.position.x)*Math.sin(g.rotation.y)+(pos.z-g.position.z)*Math.cos(g.rotation.y)>0
  gl.render(scene,cam)}
 tick()
 return {look,zoomBy,
  day:d=>{amb.intensity=d?.75:.3;sun.intensity=d?.45:.08;lamp.intensity=d?0:.9;scene.background.set(d?'#17262d':'#05060b')},
  room:h=>{walls[3].children[0].material.color.set(h).convertSRGBToLinear()},
  apply:sel=>{for(const s of SERVICES){const z=zones[s.id],{d,c}=sel[s.id];z.wm.color.set(COLOURS[c][1]).convertSRGBToLinear();want[s.id]=d
    tex(s,d).then(t=>{if(want[s.id]!==d)return
     z.pm.map=t;z.pm.needsUpdate=true;z.pic.visible=true
     const a=t.image.width/t.image.height,st=s.id==='statues',w=Math.min(st?2.4:3.2,(st?2.8:2.4)*a),h=w/a
     z.pic.scale.set(w,h,1)
     if(st){z.pm.transparent=true;z.pm.alphaTest=.55;z.pic.position.set(s.x,.95+h/2,.4);return}
     z.rim.scale.set(w*1.3,h*1.3,1);z.rim.visible=true})}},
  dispose:()=>{cancelAnimationFrame(raf);ro.disconnect();gl.dispose();cv.remove()}}
}

export default function View3D({active,service,setService,start=null}){
 const el=useRef(),api=useRef(),on=useRef(active),last=useRef(service)
 on.current=active
 const [sel,setSel]=useState(initial),[day,setDay]=useState(true),[focus,setFocus]=useState(start),[ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 useEffect(()=>{let dead=false
  loadThree().then(T=>{if(dead)return;api.current=build(T,el.current,()=>on.current);setReady(true)}).catch(()=>setFailed(true))
  return()=>{dead=true;api.current&&api.current.dispose()}},[])
 useEffect(()=>{ready&&api.current.apply(sel)},[sel,ready])
 useEffect(()=>{ready&&api.current.day(day)},[day,ready])
 useEffect(()=>{if(last.current!==service){last.current=service;setFocus(service)}},[service])
 useEffect(()=>{ready&&api.current.look(focus)},[focus,ready])

 const svc=SERVICES.find(s=>s.id===focus)
 const [tour,setTour]=useState(false)
 useEffect(()=>{if(!tour)return;let i=0;const next=()=>{const s=SERVICES[i++];choose(s?s.id:null);if(!s)setTour(false)};next();const t=setInterval(next,4200);return()=>clearInterval(t)},[tour])
 const choose=id=>{setFocus(id);if(id){last.current=id;setService(id)}api.current&&api.current.look(id)}
 const set=(k,n)=>setSel(x=>({...x,[svc.id]:{...x[svc.id],[k]:n}}))
 const quote=()=>window.open(`https://wa.me/917845957822?text=${encodeURIComponent(`3D view enquiry\n${SERVICES.map(s=>`${s.name}: ${s.names[sel[s.id].d]} (wall ${COLOURS[sel[s.id].c][0]})`).join('\n')}\nLight: ${day?'Day':'Night'}\nPlease share a quote.`)}`,'_blank')
 const pill=a=>`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs md:text-sm cursor-pointer ${a?'bg-red-600 border-red-600 text-white':'bg-[#fdf8f1] border-amber-700 text-black'}`
 const row='flex gap-2 overflow-x-auto max-w-full shrink-0'

 return <div className={`absolute inset-0 flex flex-col bg-[#17262d] select-none pt-2 ${active?'':'invisible'}`}>
  <div className="flex flex-wrap items-center justify-between gap-2 px-3 md:px-10 py-2">
   <h2 className="text-lg md:text-3xl">Your Room in 3D</h2>
   <div className="flex flex-wrap gap-2">
    <button className={pill()} onClick={()=>setDay(!day)}>{day?'☾ Night':'☀ Day'}</button>
    <button aria-label="Zoom in" className={pill()} onClick={()=>api.current&&api.current.zoomBy(.82)}>＋</button>
    <button aria-label="Zoom out" className={pill()} onClick={()=>api.current&&api.current.zoomBy(1.22)}>－</button>
<button className={pill()} onClick={()=>{setSel(initial());setDay(true);setTour(false);choose(null)}}>Reset design</button><button className={pill(tour)} onClick={()=>{if(tour)choose(null);setTour(!tour)}}>{tour?'■ Stop tour':'▶ Tour'}</button><button className="rounded-full bg-green-700 text-white px-4 py-1.5 text-xs md:text-sm font-semibold cursor-pointer" onClick={quote}>Quote my design</button>
   </div>
  </div>
  <div ref={el} className="relative flex-1 min-h-0 overflow-hidden cursor-grab">{failed&&<p className="absolute inset-0 grid place-items-center text-sm">3D could not load. Check your internet and refresh.</p>}</div>
  <div className="bg-[#fdf8f1] text-black px-2 py-2 flex flex-col items-center gap-2">
   <div className={row}><button className={pill(!focus)} onClick={()=>choose(null)}>Whole room</button>{SERVICES.map(s=><button key={s.id} className={pill(focus===s.id)} onClick={()=>choose(s.id)}>{s.name}</button>)}</div>
   {svc?<>
    <div className={row}>{svc.names.map((n,i)=><button key={n} onClick={()=>set('d',i)} className={`shrink-0 flex items-center gap-2 rounded-lg border-2 px-2 py-1 text-xs cursor-pointer ${sel[svc.id].d===i?'border-red-600':'border-amber-700/30'}`}><img src={`/art/${svc.id}${i}.${svc.id==='statues'?'png':'jpg'}`} alt="" className="h-9 w-9 rounded object-contain"/>{n}</button>)}</div>
    <div className={`${row} items-center p-0.5`}><span className="text-xs">Wall</span>{COLOURS.map(([n,h],i)=><button key={n} title={n} aria-label={n} onClick={()=>set('c',i)} className={`h-7 w-7 shrink-0 rounded-full border-2 cursor-pointer ${sel[svc.id].c===i?'border-red-600 scale-110':'border-black/20'}`} style={{background:h}}/>)}</div>
   </>:<div className={`${row} items-center p-0.5`}><span className="text-xs">Paint all walls</span>{COLOURS.map(([n,h],i)=><button key={n} title={n} aria-label={n} onClick={()=>{setSel(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,{...v,c:i}])));api.current&&api.current.room(h)}} className="h-7 w-7 shrink-0 rounded-full border-2 border-black/20 cursor-pointer" style={{background:h}}/>)}</div>}
  </div>
 </div>
}
