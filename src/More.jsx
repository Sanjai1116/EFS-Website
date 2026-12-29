import {useEffect,useRef,useState} from 'react'
const PROMISES=[['Customized designs','Every space is unique, and so are our designs.'],['Quality materials','Suitable materials for lasting results.'],['Neat execution','Organised work and careful fixing.'],['Clear communication','You know the design and price before we start.']]
export function Measure(){
 const r=useRef(),[p,set]=useState(0)
 useEffect(()=>{const f=()=>{const b=r.current.getBoundingClientRect();set(Math.min(1,Math.max(0,-b.top/(b.height-innerHeight))))};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 const i=Math.min(3,Math.floor(p*4))
 return <section ref={r} className="cs !p-0" style={{height:'300svh'}}><div className="sticky top-0 h-svh flex flex-col items-center justify-center overflow-hidden text-center px-4">
  <p className="kicker">Measure us by these</p><div key={i} className="stepin mt-3 min-h-32"><h2 className="text-3xl md:text-6xl">{PROMISES[i][0]}</h2><p className="mt-3">{PROMISES[i][1]}</p></div>
  <div className="tape"><div className="blade" style={{width:`${12+p*88}%`}}/><div className="case" style={{left:`${12+p*88}%`}}>EFS</div></div>
  <a href="#contact" className="btn bg-black !text-white mt-10">Get your space measured</a></div></section>
}
const MAT=[['Relief','mural','mural3'],['Wood','machine','machine0'],['Plaster','machine','machine2'],['Fabric','curtains','curtains1'],['Sculpture','statues','mural2']]
export function Materials({go}){
 const [on,set]=useState(3)
 return <section className="cs px-4 py-16 text-center"><p className="kicker">Materials</p><h2 className="text-3xl md:text-5xl mt-2">The difference is in the details</h2>
  <div className="strips">{MAT.map(([n,id,img],i)=><button key={n} onPointerEnter={()=>set(i)} onClick={()=>on===i?go(id):set(i)} className={on===i?'on':''} style={{backgroundImage:`url(/art/${img}.jpg)`}}><span>{n}</span></button>)}</div>
  <p className="text-sm mt-3 opacity-70">Tap once to open, tap again to see the service.</p></section>
}
const ART=[['Golden tree','/art/handmade0.jpg',180],['Wood chevron','/art/machine0.jpg',220],['Blossom mural','/art/mural0.jpg',250]]
export function WallSize(){
 const [w,setW]=useState(12),[h,setH]=useState(9),[a,setA]=useState(0),W=Math.min(40,Math.max(4,+w||4)),H=Math.min(20,Math.max(6,+h||6))
 const [name,src]=ART[a],num=(v,s,l)=><label className="text-sm font-semibold">{l} (ft)<input type="number" inputMode="decimal" value={v} onChange={e=>s(e.target.value)} className="block w-24 rounded-lg border border-black/30 px-3 py-2"/></label>
 return <section className="cs px-4 py-16"><div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2 items-center"><div>
   <p className="kicker">Your wall</p><h2 className="text-3xl md:text-5xl my-3">From blank wall to yours</h2>
   <div className="flex gap-3">{num(w,setW,'Width')}{num(h,setH,'Height')}</div>
   <div className="flex flex-wrap gap-2 mt-4">{ART.map(([n],i)=><button key={n} onClick={()=>setA(i)} className={`btn text-sm border ${a===i?'bg-red-800 !text-white':'border-black/30'}`}>{n}</button>)}</div>
   <p className="mt-4">Wall area: <b>{Math.round(W*H)} sq ft</b></p>
   <button className="btn bg-red-800 !text-white mt-3" onClick={()=>window.open(`https://wa.me/917845957822?text=${encodeURIComponent(`Hi, my wall is ${W} x ${H} ft. I like the ${name} design. Please share a quote.`)}`)}>Send for a quote</button></div>
  <div className="plainwall" style={{aspectRatio:`${W}/${H}`}}><img key={src} src={src} alt={name} className="pop"/><div className="seat"/></div></div></section>
}
