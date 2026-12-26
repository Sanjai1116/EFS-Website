import {useEffect,useRef,useState} from 'react'
import {loadThree} from './View3D'
const WALLS=[['Warm white','#f1ebe0'],['Beige','#d8c3a5'],['Grey','#9c9a96'],['Sage','#8a9a80'],['Teal','#24515a'],['Navy','#1f2d4d'],['Terracotta','#b3644a'],['Maroon','#6e2433'],['Charcoal','#33312f']]
let lastWall='#d8c3a5' // remembers the customer's wall colour
// the design alone on a wall of any colour; it unrolls like a sheet
export default function WallView({src,info:[name,text],onClose,onStep}){
 const el=useRef(),api=useRef({}),[wall,setWall]=useState(lastWall),[torch,setTorch]=useState(false),raking=useRef(torch),[eve,setEve]=useState(false),night=useRef(eve),[failed,setFailed]=useState(false),col=useRef(wall)
 col.current=lastWall=wall;night.current=eve;raking.current=torch
 const n=parseInt(wall.slice(1),16),light=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140
 useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')onStep(1);if(e.key==='ArrowLeft')onStep(-1)}
  addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
 useEffect(()=>{let dead=false,raf,gl,ro
  loadThree().then(T=>{if(dead)return
   const box=el.current;gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));gl.outputEncoding=T.sRGBEncoding
   gl.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';box.appendChild(gl.domElement)
   const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,60);scene.background=new T.Color(col.current)
   let mx=0,my=0,x=0,y=0,h=3,w=3
   const gc=document.createElement('canvas');gc.width=gc.height=256;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(128,128,20,128,128,128)
   gr.addColorStop(0,'#ffc977');gr.addColorStop(.55,'#ff9d3c66');gr.addColorStop(1,'#ff9d3c00');gx.fillStyle=gr;gx.fillRect(0,0,256,256)
   const glow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));glow.position.z=-.08;scene.add(glow)
   let zoom=1,px=0,py=0,pinch=0;const pts=new Map()
   const clamp=()=>{zoom=Math.min(3,Math.max(1,zoom));const lx=w*(1-1/zoom)/2,ly=h*(1-1/zoom)/2;px=Math.min(lx,Math.max(-lx,px));py=Math.min(ly,Math.max(-ly,py))}
   api.current.level=()=>zoom
   api.current.zoom=f=>{zoom=f?zoom*f:1;clamp()}
   box.onwheel=e=>api.current.zoom(e.deltaY<0?1.12:1/1.12)
   box.ondblclick=()=>api.current.zoom(0)
   box.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);box.setPointerCapture(e.pointerId)}
   box.onpointerup=box.onpointercancel=e=>{pts.delete(e.pointerId);pinch=0}
   const size=()=>{const W=box.clientWidth,H=box.clientHeight;gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
   new T.TextureLoader().load(src,t=>{if(dead)return;t.encoding=T.sRGBEncoding;t.anisotropy=gl.capabilities.getMaxAnisotropy()
    const a=t.image.width/t.image.height;h=Math.min(3.4,4.6/a);w=h*a
    const geo=new T.PlaneGeometry(w,h,1,120),pos=geo.attributes.position,base=Float32Array.from(pos.array)
    const art=new T.Mesh(geo,new T.MeshBasicMaterial({map:t,side:T.DoubleSide,transparent:true}));scene.add(art)
    const lit=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{map:{value:t},at:{value:new T.Vector2(.5,.5)},px:{value:new T.Vector2(1/t.image.width,1/t.image.height)}},
     vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
     fragmentShader:'uniform sampler2D map;uniform vec2 at,px;varying vec2 v;float L(vec2 p){return dot(texture2D(map,p).rgb,vec3(.3,.59,.11));}void main(){vec4 c=texture2D(map,v);vec2 d=px*2.;vec3 n=normalize(vec3((L(v-vec2(d.x,0.))-L(v+vec2(d.x,0.)))*3.,(L(v-vec2(0.,d.y))-L(v+vec2(0.,d.y)))*3.,1.));vec3 l=vec3(at-v,.25);float k=max(dot(n,normalize(l)),0.);float f=smoothstep(.95,0.,length(at-v));gl_FragColor=vec4(c.rgb*(.3+k*f*1.15),c.a);}'})
    const flat=art.material
    api.current.light=(x,y)=>lit.uniforms.at.value.set(x,y)
    api.current.look=on=>{art.material=on?lit:flat}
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
   box.onpointermove=e=>{const r=box.getBoundingClientRect()
    api.current.light&&api.current.light((e.clientX-r.left)/r.width*1.4-.2,1.2-(e.clientY-r.top)/r.height*1.4)
    if(pts.has(e.pointerId)){const [ox,oy]=pts.get(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY])
     if(pts.size===2){const [p,q]=[...pts.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pinch)zoom*=d/pinch;pinch=d}
     else{px-=(e.clientX-ox)/r.height*h/zoom;py+=(e.clientY-oy)/r.height*h/zoom}
     clamp()}
    mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5}
   box.onpointerleave=()=>mx=my=0
   const tick=now=>{raf=requestAnimationFrame(tick);api.current.tick&&api.current.tick(now);api.current.look&&api.current.look(raking.current);scene.background.set(col.current);const n=night.current;if(n)scene.background.multiplyScalar(.3)
    glow.scale.set(w*2.3,h*1.7,1);glow.material.opacity+=((n?.8:0)-glow.material.opacity)*.08
    scene.children.forEach(o=>{if(o.geometry&&o.geometry.parameters.heightSegments>1&&o.material.color)o.material.color.set(n?'#ecd6b8':'#ffffff')})
    x+=((zoom>1?0:mx*.5)-x)*.06;y+=((zoom>1?0:my*.25)-y)*.06
    const k=Math.tan(20*Math.PI/180),d=Math.max((h/2+.35)/k,(w/2+.25)/(k*cam.aspect))
    cam.position.set(px+Math.sin(x)*d/zoom,py-y*d*.4,Math.cos(x)*d/zoom);cam.lookAt(px,py,0);gl.render(scene,cam)}
   raf=requestAnimationFrame(tick)
  }).catch(()=>setFailed(true))
  return()=>{dead=true;api.current={};cancelAnimationFrame(raf);ro&&ro.disconnect();if(gl){gl.dispose();gl.forceContextLoss();gl.domElement.remove()}}},[src])
 const ask=()=>window.open(`https://wa.me/917845957822?text=${encodeURIComponent(`Hello, I like the "${name}" design. My wall colour is ${wall}. Please share the price.`)}`)
 const btn=`btn ${light&&!eve?'bg-black/10':'bg-white/15'}`
 return <div className="fixed inset-0 z-30 flex flex-col transition-colors duration-500" style={{background:eve?`color-mix(in srgb,${wall} 30%,#000)`:wall,color:light&&!eve?'#1b1b1b':'#fff'}}>
  <div key={src} ref={el} onTouchStart={e=>api.current.sx=e.touches.length===1?e.touches[0].clientX:null} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-api.current.sx;if(!raking.current&&api.current.sx!=null&&Math.abs(d)>70&&(api.current.level?.()||1)===1)onStep(d<0?1:-1)}} className="slide flex-1 min-h-0 relative touch-none">{failed&&<img src={src} alt={name} className="absolute inset-0 w-full h-full object-contain p-6"/>}</div>
  <div className="px-3 pb-4 text-center"><h3 className="text-lg font-semibold">{name}</h3><p className="text-sm opacity-80">{text}</p>
   <div className="flex flex-wrap justify-center items-center gap-2 mt-3"><span className="text-sm">Your wall colour</span>
    {WALLS.map(([t,c])=><button key={c} title={t} aria-label={t} onClick={()=>setWall(c)} className={`sw ${wall===c?'on':''}`} style={{background:c}}/>)}
    <label className={`${btn} text-sm`}>Any colour <input type="color" value={wall} onChange={e=>setWall(e.target.value)} className="w-7 h-5 align-middle"/></label></div>
   <div className="flex flex-wrap justify-center gap-2 mt-3"><button className={btn} onClick={()=>onStep(-1)}>‹ Prev</button><button className={btn} onClick={()=>api.current.replay&&api.current.replay()}>↻ Open again</button><button className={btn} onClick={()=>onStep(1)}>Next ›</button>
    <button className={btn} onClick={()=>setEve(!eve)}>{eve?'☀ Day light':'☾ Evening light'}</button>
    <button className={`btn ${torch?'bg-amber-600 text-white':light&&!eve?'bg-black/10':'bg-white/15'}`} onClick={()=>setTorch(!torch)}>🔦 Texture</button>
    <button className={btn} aria-label="Zoom out" onClick={()=>api.current.zoom&&api.current.zoom(1/1.3)}>−</button><button className={btn} aria-label="Zoom in" onClick={()=>api.current.zoom&&api.current.zoom(1.3)}>＋</button>
    <button className="btn bg-green-700 text-white" onClick={ask}>Ask price on WhatsApp</button><button className="btn bg-red-600 text-white" onClick={onClose}>Close</button></div></div>
 </div>
}
