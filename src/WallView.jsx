import {useEffect,useRef,useState} from 'react'
import {loadThree} from './View3D'
const WALLS=[['Warm white','#f1ebe0'],['Beige','#d8c3a5'],['Grey','#9c9a96'],['Sage','#8a9a80'],['Teal','#24515a'],['Navy','#1f2d4d'],['Terracotta','#b3644a'],['Maroon','#6e2433'],['Charcoal','#33312f']]
let lastWall='#d8c3a5' // remembers the customer's wall colour
// the design alone on a wall of any colour; it unrolls like a sheet
export default function WallView({src,info:[name,text],onClose,onStep}){
 const el=useRef(),api=useRef({}),[wall,setWall]=useState(lastWall),[failed,setFailed]=useState(false),col=useRef(wall)
 col.current=lastWall=wall
 const n=parseInt(wall.slice(1),16),light=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140
 useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')onStep(1);if(e.key==='ArrowLeft')onStep(-1)}
  addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
 useEffect(()=>{let dead=false,raf,gl,ro
  loadThree().then(T=>{if(dead)return
   const box=el.current;gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));gl.outputEncoding=T.sRGBEncoding
   gl.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';box.appendChild(gl.domElement)
   const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,60);scene.background=new T.Color(col.current)
   let mx=0,my=0,x=0,y=0,h=3,w=3
   const size=()=>{const W=box.clientWidth,H=box.clientHeight;gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
   new T.TextureLoader().load(src,t=>{if(dead)return;t.encoding=T.sRGBEncoding;t.anisotropy=gl.capabilities.getMaxAnisotropy()
    const a=t.image.width/t.image.height;h=Math.min(3.4,4.6/a);w=h*a
    const geo=new T.PlaneGeometry(w,h,1,120),pos=geo.attributes.position,base=Float32Array.from(pos.array)
    const art=new T.Mesh(geo,new T.MeshBasicMaterial({map:t,side:T.DoubleSide,transparent:true}));scene.add(art)
    let shade
    if(!src.endsWith('.png')){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.shadowColor='#000a';g.shadowBlur=12;g.fillStyle='#0006';g.fillRect(14,14,100,100)
     shade=new T.Mesh(new T.PlaneGeometry(w*1.26,h*1.26),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));shade.position.z=-.05;scene.add(shade)}
    let start=performance.now()
    api.current.replay=()=>start=performance.now()
    api.current.tick=now=>{const p=Math.min(1,Math.max(0,(now-start-200)/1900)),L=h*(p<.5?4*p*p*p:1-Math.pow(2-2*p,3)/2)
     for(let i=0;i<pos.count;i++){const s=h/2-base[i*3+1];let Y=h/2-s,Z=0
      if(s>L){const q=s-L,r=Math.max(.06,.2-q*.025),ang=q/r;Y=h/2-L-r*Math.sin(ang);Z=r*(1-Math.cos(ang))+q*.012}
      pos.setY(i,Y);pos.setZ(i,Z)}
     pos.needsUpdate=true
     if(shade){shade.scale.y=Math.max(.01,L/h);shade.position.y=h/2-L/2-.05}}
   },undefined,()=>setFailed(true))
   ro=new ResizeObserver(size);ro.observe(box);size()
   box.onpointermove=e=>{const r=box.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5}
   box.onpointerleave=()=>mx=my=0
   const tick=now=>{raf=requestAnimationFrame(tick);api.current.tick&&api.current.tick(now);scene.background.set(col.current)
    x+=(mx*.5-x)*.06;y+=(my*.25-y)*.06
    const k=Math.tan(20*Math.PI/180),d=Math.max((h/2+.35)/k,(w/2+.25)/(k*cam.aspect))
    cam.position.set(Math.sin(x)*d,-y*d*.4,Math.cos(x)*d);cam.lookAt(0,0,0);gl.render(scene,cam)}
   raf=requestAnimationFrame(tick)
  }).catch(()=>setFailed(true))
  return()=>{dead=true;api.current={};cancelAnimationFrame(raf);ro&&ro.disconnect();if(gl){gl.dispose();gl.forceContextLoss();gl.domElement.remove()}}},[src])
 const ask=()=>window.open(`https://wa.me/917845957822?text=${encodeURIComponent(`Hello, I like the "${name}" design. My wall colour is ${wall}. Please share the price.`)}`)
 const btn=`btn ${light?'bg-black/10':'bg-white/15'}`
 return <div className="fixed inset-0 z-30 flex flex-col transition-colors duration-500" style={{background:wall,color:light?'#1b1b1b':'#fff'}}>
  <div ref={el} className="flex-1 min-h-0 relative touch-none">{failed&&<img src={src} alt={name} className="absolute inset-0 w-full h-full object-contain p-6"/>}</div>
  <div className="px-3 pb-4 text-center"><h3 className="text-lg font-semibold">{name}</h3><p className="text-sm opacity-80">{text}</p>
   <div className="flex flex-wrap justify-center items-center gap-2 mt-3"><span className="text-sm">Your wall colour</span>
    {WALLS.map(([t,c])=><button key={c} title={t} aria-label={t} onClick={()=>setWall(c)} className={`sw ${wall===c?'on':''}`} style={{background:c}}/>)}
    <label className={`${btn} text-sm`}>Any colour <input type="color" value={wall} onChange={e=>setWall(e.target.value)} className="w-7 h-5 align-middle"/></label></div>
   <div className="flex flex-wrap justify-center gap-2 mt-3"><button className={btn} onClick={()=>onStep(-1)}>‹ Prev</button><button className={btn} onClick={()=>api.current.replay&&api.current.replay()}>↻ Open again</button><button className={btn} onClick={()=>onStep(1)}>Next ›</button>
    <button className="btn bg-green-700 text-white" onClick={ask}>Ask price on WhatsApp</button><button className="btn bg-red-600 text-white" onClick={onClose}>Close</button></div></div>
 </div>
}
