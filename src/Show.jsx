import {useEffect,useRef,useState} from 'react'
import {loadThree} from './View3D'
import {STEPS} from './content'

// three.js opening: gold dust gathers, the logo turns in, then the site opens
export function Intro({done}){
 const el=useRef(),[out,setOut]=useState(false)
 useEffect(()=>{let raf,gl,dead=false
  const a=setTimeout(()=>setOut(true),3200),b=setTimeout(done,4000)
  loadThree().then(T=>{if(dead)return
   const w=innerWidth,h=innerHeight,scene=new T.Scene(),cam=new T.PerspectiveCamera(50,w/h,.1,100);cam.position.z=10
   gl=new T.WebGLRenderer({antialias:true,alpha:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));gl.setSize(w,h);el.current.appendChild(gl.domElement);el.current.classList.add('live')
   const lw=Math.min(6,7*w/h),logo=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide}));logo.visible=false;scene.add(logo)
   new T.TextureLoader().load('/img/logo.png',t=>{logo.material.map=t;logo.material.needsUpdate=true;logo.userData.h=lw*t.image.height/t.image.width;logo.visible=true})
   const n=900,from=new Float32Array(n*3),to=new Float32Array(n*3),geo=new T.BufferGeometry()
   for(let i=0;i<n;i++){const r=3.6+Math.random()*1.4,q=Math.random()*6.283;from.set([(Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*20],i*3);to.set([Math.cos(q)*r*lw/6,Math.sin(q)*r*.7,(Math.random()-.5)*2],i*3)}
   geo.setAttribute('position',new T.BufferAttribute(from.slice(),3))
   const dust=new T.Points(geo,new T.PointsMaterial({color:'#e8b85a',size:.07,transparent:true}));scene.add(dust)
   const t0=performance.now(),tick=()=>{const s=(performance.now()-t0)/1000,k=1-Math.pow(1-Math.min(s/1.8,1),3),p=geo.attributes.position
    for(let i=0;i<n*3;i++)p.array[i]=from[i]+(to[i]-from[i])*k;p.needsUpdate=true;dust.rotation.z=s*.12
    logo.scale.set(lw*k,(logo.userData.h||1)*k,1);logo.rotation.y=(1-k)*6.283;cam.position.z=10-Math.max(0,s-2.4)*5
    gl.render(scene,cam);raf=requestAnimationFrame(tick)};tick()}).catch(()=>{})
  return()=>{dead=true;clearTimeout(a);clearTimeout(b);cancelAnimationFrame(raf);gl&&(gl.dispose(),gl.domElement.remove())}},[])
 return <div onClick={done} className={`intro ${out?'out':''}`}><div ref={el} className="absolute inset-0"/><img src="/img/logo.png" alt="Elite Finish Solution" className="pop w-48 rounded-lg"/></div>
}

// 0..1 progress of a tall section while it is pinned to the screen
function useScroll(){
 const r=useRef(),[p,set]=useState(0)
 useEffect(()=>{const f=()=>{const b=r.current.getBoundingClientRect();set(Math.min(1,Math.max(0,-b.top/(b.height-innerHeight))))};f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f)}},[])
 return [r,p]
}
const Pin=({r,n,className,children})=><section ref={r} style={{height:`${n*60+100}svh`}}><div className={`sticky top-0 h-svh flex flex-col items-center justify-center overflow-hidden px-4 pt-16 ${className}`}>{children}</div></section>

export function BuildWall({list}){
 const [r,p]=useScroll(),shown=Math.min(list.length,1+Math.floor(p*list.length*1.1))
 return <Pin r={r} n={list.length} className="cream"><p className="kicker">Why Elite</p><h2 className="text-3xl md:text-5xl my-3">Let’s build your wall.</h2>
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 w-full max-w-3xl mt-4">{list.map((l,i)=>{const [t,d]=l.split(': ')
   return <div key={t} className={`brick ${i<shown?'on':''}`}><b>0{i+1}</b><h3 className="font-semibold text-sm md:text-lg">{t}</h3><p className="text-[11px] md:text-sm mt-1 opacity-70">{d}</p></div>})}</div></Pin>
}

export function HowWeWork(){
 const [r,p]=useScroll(),i=Math.min(3,Math.floor(p*4))
 return <Pin r={r} n={4} className="bg-[#14100e]">
  <div className={`board s${i}`}><div className="sketch"/><img src="/art/handmade0.jpg" alt="Sample wall design"/></div>
  <h2 className="text-3xl md:text-5xl mt-6 mb-4">How we work</h2>
  <div key={i} className="stepin border-l-4 border-red-600 pl-4 max-w-md"><h3 className="text-xl font-semibold">{i+1}. {STEPS[i][0]}</h3><p className="text-white/70 text-sm mt-1">{STEPS[i][1]}</p></div></Pin>
}

// one different wall per service, each opens as you scroll
const WALLS=[['mural','Mural Art','art/mural0','#e9ddc8'],['wallpaper','Wallpaper','art/wallpaper0','#8f9c84'],['handmade','Handmade Art','art/handmade3','#7d2630'],['machine','Machine Art','art/machine0','#d8d2c8'],['curtains','Curtains','art/curtains1','#26324f'],['statues','Statues','art/statues2','#3b2c25'],['blinds','Blinds','art/blinds0','#b9a58a']]
export function WallTour({go}){
 const [r,p]=useScroll(),x=p*WALLS.length
 return <Pin r={r} n={WALLS.length} className="!px-0 !pt-0 bg-black">{WALLS.map(([id,name,img,c],i)=>{const k=Math.min(1,Math.max(0,(x-i+.35)/.55)),v=i===0?1:k
   return <div key={id} className="absolute inset-0" style={{clipPath:`inset(0 ${(1-v)*50}%)`,visibility:v?'visible':'hidden'}}>
    <div className="wall" style={{backgroundColor:c}}>
     <div className="relative mt-16" style={{transform:`perspective(900px) rotateY(${(1-v)*35}deg) scale(${.85+v*.15})`}}>
      <img src={`/${img}.${id==='statues'?'png':'jpg'}`} alt={name} className={`max-h-[46svh] max-w-[82vw] ${id==='statues'?'':'border-8 border-amber-800 shadow-2xl'}`}/>
      <button onClick={()=>go(id)} aria-label={`Open ${name}`} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer"><span className="rounded-full bg-white text-black text-xs px-3 py-1">{name}</span><span className="dot"/></button></div>
     <div className="floor"/><p style={{opacity:Math.round(x)===i?1:0}} className="absolute bottom-20 left-4 text-white text-xl md:text-3xl font-semibold drop-shadow">{name} <span className="text-sm opacity-70">{i+1}/7</span></p></div></div>})}</Pin>
}

export function Samples({go}){
 const S=[['Wood','machine0','machine'],['Plaster','mural3','mural'],['Fabric','wallpaper1','wallpaper'],['Sculpture','mural2','mural'],['Metal','handmade1','handmade']]
 return <section className="cream py-16 text-center px-4"><p className="kicker">Materials</p><h2 className="text-3xl md:text-5xl mt-2">Pick a sample</h2>
  <div className="rail">{S.map(([n,img,id],i)=><button key={n} onClick={()=>go(id)} className="swingy cursor-pointer" style={{animationDelay:`${-i*.7}s`}}><img src={`/art/${img}.jpg`} alt={n}/><span>{n}</span></button>)}</div></section>
}

const QA=[['What do you offer?','Murals, custom wallpaper, handmade and machine wall art, curtains, statues and blinds.'],['Can the design match my room?','Yes. Size, colour and theme are customised to your space.'],['Do you work on shops and offices too?','Yes, both homes and commercial spaces.'],['Where are you based?','Ambattur, Chennai.'],['How do I get a price?','Send a photo and size of your wall on WhatsApp for a quote.']]
export function Faq(){
 const [q,set]=useState('')
 return <section className="cream py-16 px-5"><div className="max-w-2xl mx-auto"><h2 className="text-3xl md:text-5xl mb-6">Questions people ask</h2>
  {QA.map(([a,b])=><details key={a} className="border-b border-black/15 py-4"><summary className="cursor-pointer font-semibold">{a}</summary><p className="mt-2 text-sm opacity-75 stepin">{b}</p></details>)}
  <div className="mt-6 flex flex-wrap gap-2"><input value={q} onChange={e=>set(e.target.value)} placeholder="Have another question? Type it here" className="flex-1 min-w-0 basis-60 rounded-full border border-black/30 px-4 py-2"/>
   <button className="btn bg-red-700 text-white" onClick={()=>q.trim()&&window.open(`https://wa.me/917845957822?text=${encodeURIComponent(q)}`)}>Ask on WhatsApp</button></div></div></section>
}

export function Torch(){
 const move=e=>{const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',`${e.clientX-b.left}px`);e.currentTarget.style.setProperty('--y',`${e.clientY-b.top}px`)}
 return <section onPointerMove={move} onPointerDown={move} className="torch"><p>Every space deserves a unique identity.</p><small>Move your mouse or finger across the wall</small></section>
}
