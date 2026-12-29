import {useContext,useEffect,useRef,useState} from 'react'
import {Lang,tr} from './lang'
import {scenes} from './data'
import {more} from './content'
const by=Object.fromEntries(scenes.map(s=>[s.id,s]))
export const IDS=['mural','wallpaper','handmade','machine','curtains','statues','blinds']
const pic=(id,n=0)=>`/art/${id}${n}.${id==='statues'?'png':'jpg'}`

function useScroll(){
 const r=useRef(),[p,set]=useState(0)
 useEffect(()=>{const f=()=>{const b=r.current.getBoundingClientRect();set(Math.min(1,Math.max(0,-b.top/Math.max(1,b.height-innerHeight))))};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return [r,p]
}
// headline whose letters settle in one by one as it comes on screen (Tamil splits by word)
export function Say({text,className=''}){
 const ta=useContext(Lang),r=useRef(),[on,set]=useState(false),t=ta?tr(text):text;let n=0
 useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting),{threshold:.3});o.observe(r.current);return()=>o.disconnect()},[])
 return <span ref={r} key={t} aria-label={t} className={`say ${on?'on':''} ${className}`}>{t.split(' ').map((w,i)=><span key={i} aria-hidden="true"><span className="inline-block whitespace-nowrap">{(ta?[w]:[...w]).map((c,j)=><i key={j} style={{transitionDelay:`${n++*(ta?90:25)}ms`}}>{c}</i>)}</span> </span>)}</span>
}

export function WallTour({go}){
 const [r,p]=useScroll(),i=Math.min(6,Math.floor(p*7)),id=IDS[i]
 const C=['#d9b98c','#8f9c84','#c49a6c','#d8cdbb','#7d2630','#5a3d2e','#cbb89a']
 return <section ref={r} className="own" style={{height:'520svh'}}><div className="sticky top-0 h-svh overflow-hidden bg-black">
  {IDS.map((k,j)=><div key={k} className={`room ${j<=i?'in':''}`} style={{backgroundColor:C[j]}}>
    <div className="art">{k==='statues'?<><img src={pic(k)} alt={by[k].menu}/><b className="plinth"/></>:<img src={pic(k)} alt={by[k].menu} className="framed"/>}
     <button onClick={()=>go(k)} className="tag" aria-label={`Open ${by[k].menu}`}><i/><span><small>0{j+1}</small>{by[k].menu}<em>View →</em></span></button></div><div className="floor"/></div>)}
  <div className="caption"><div key={id} className="stepin"><h3>{by[id].menu}</h3><p>{by[id].text}</p><button onClick={()=>go(id)} className="underline font-semibold cursor-pointer">See {by[id].menu} ↗</button></div>
   <div className="flex items-center gap-1 mt-3 text-xs">{IDS.map((k,j)=><i key={k} className={`h-1 rounded ${j===i?'w-7 bg-red-700':'w-3 bg-black/20'}`}/>)}<button onClick={()=>go('services')} className="ml-auto cursor-pointer">See all services →</button></div></div></div></section>
}

const STEP=[['Discover','Understand the space, requirements and personal style.'],['Imagine','Explore creative directions and customized possibilities.'],['Design','Develop the selected décor or finish concept.'],['Create','Prepare the chosen solution with attention to detail.'],['Transform','Execute the agreed work and bring the vision into the space.']]
export function HowWeWork(){
 const [r,p]=useScroll(),i=Math.min(4,Math.floor(p*5))
 return <section ref={r} className="own how" style={{height:'420svh'}}><div className="sticky top-0 h-svh flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-14 px-4 pt-24 overflow-hidden">
  <div className={`stage5 s${i}`}><div className="paint"/><div className="guide"/><img src={pic('handmade')} alt="Sample wall design"/><div className="sofa"/><div className="table"/><div className="lamp"/></div>
  <div className="max-w-md w-full"><h2 className="text-3xl md:text-6xl mb-3">How we work</h2>{STEP.map(([t,d],j)=><div key={t} className={`step ${j===i?'on':''}`}><h3>{j+1}. {t}</h3><p>{d}</p></div>)}</div></div></section>
}

export function ServiceBoard({go}){
 const [id,set]=useState('handmade'),s=by[id]
 return <section className="own cream px-4 py-16"><div className="max-w-6xl mx-auto"><h2 className="text-4xl md:text-6xl mb-8 text-center"><Say text="Choose what your space needs"/></h2>
  <div className="grid gap-8 lg:grid-cols-[2fr_1fr] items-center">
   <div className="mosaic">{IDS.map((k,i)=><button key={k} className={`m${i} ${k===id?'on':''}`} onPointerEnter={e=>e.pointerType==='mouse'&&set(k)} onClick={()=>set(k)}><img src={pic(k)} alt=""/><span>{by[k].menu}</span></button>)}<div className="curt l"/><div className="curt r"/></div>
   <div key={id} className="stepin"><h3 className="text-3xl font-bold">{s.menu}</h3><p className="my-3">{more[id].intro}</p><ul>{s.list.map(l=><li key={l} className="border-b border-black/10 py-2 text-sm">{l}</li>)}</ul>
    <div className="flex gap-4 mt-4 font-semibold"><button className="underline cursor-pointer" onClick={()=>go(id)}>View designs</button><a className="underline" target="_blank" rel="noreferrer" href={`https://wa.me/917845957822?text=${encodeURIComponent(`Hi, I want to know about ${s.menu}.`)}`}>Ask on WhatsApp</a></div></div></div></div></section>
}

export function WallSize(){
 const [v,set]=useState({w:12,h:9,a:4,b:3}),[src,setSrc]=useState('')
 const n=(k,min,max)=>Math.min(max,Math.max(min,+v[k]||min)),W=n('w',4,60),H=n('h',6,30),A=n('a',1,W),B=n('b',1,H)
 useEffect(()=>()=>{src&&URL.revokeObjectURL(src)},[src])
 const field=(k,l)=><label className="text-sm font-semibold">{l}<input type="number" inputMode="decimal" value={v[k]} onChange={e=>set({...v,[k]:e.target.value})} className="block w-full rounded-lg border border-black/30 bg-white px-3 py-2"/></label>
 return <section className="own cream px-4 py-16"><div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[1fr_1.4fr] items-center">
  <div><h2 className="text-4xl md:text-6xl mb-5"><Say text="From blank wall to yours"/></h2>
   <div className="grid grid-cols-2 gap-3">{field('w','Wall width (ft)')}{field('h','Wall height (ft)')}{field('a','Design width (ft)')}{field('b','Design height (ft)')}</div>
   <label className="btn inline-block mt-4 bg-black text-white">{src?'Change picture':'Add your picture'}<input type="file" accept="image/*" hidden onChange={e=>e.target.files[0]&&setSrc(URL.createObjectURL(e.target.files[0]))}/></label>
   <p className="mt-3">Wall {W} × {H} ft · Design {A} × {B} ft</p>
   <button className="btn bg-red-800 text-white mt-3" onClick={()=>window.open(`https://wa.me/917845957822?text=${encodeURIComponent(`Hi, my wall is ${W} x ${H} ft and I need a design of ${A} x ${B} ft. Please share a quote. I will send the picture here.`)}`)}>Send size for a quote</button></div>
  <div className="blank" style={{width:`min(100%,calc(65svh*${W/H}))`,aspectRatio:`${W}/${H}`}}><div className="hole" style={{width:`${A/W*100}%`,height:`${B/H*100}%`}}>{src?<img src={src} alt="Your design"/>:<span>Your picture</span>}</div><small className="top-1 left-1/2">{W} ft</small><small className="left-1 top-1/2">{H} ft</small></div></div></section>
}

export function Book({go}){
 const [n,set]=useState(0),[turn,setTurn]=useState(false),next=(n+1)%7,[open,setOpen]=useState(false),[seen,setSeen]=useState(false),box=useRef()
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{setSeen(e.isIntersecting);if(!e.isIntersecting){setOpen(false);set(0);setTurn(false)}},{threshold:.3});o.observe(box.current);return()=>o.disconnect()},[])
 useEffect(()=>{if(!seen)return;if(!open){const t=setTimeout(()=>setOpen(true),3000);return()=>clearTimeout(t)}
  const t=setTimeout(()=>turn?(set(next),setTurn(false)):setTurn(true),turn?1200:3000);return()=>clearTimeout(t)},[n,turn,open,seen])
 const text=i=><div className="pg txt"><small>{i+1} / 7</small><h3>{by[IDS[i]].menu}</h3><p>{by[IDS[i]].text}</p><button onClick={()=>go(IDS[i])}>See designs →</button></div>
 const img=i=><div className="pg"><img src={pic(IDS[i])} alt={by[IDS[i]].menu}/></div>
 return <section className="own px-3 py-16 text-center bg-[#2a0f14] text-white"><h2 className="text-4xl md:text-6xl mb-8"><Say text="Find your wall"/></h2>
  <div ref={box} className={`tome ${open?'':'shut'}`}><button className="cover-front" onClick={()=>setOpen(true)} aria-label="Open the book"><small>Elite Finish Solution</small><b>The wall book</b><span>Click to open →</span></button><div className="half l">{text(n)}</div><div className="half r" onClick={()=>setTurn(true)}>{img(turn?next:n)}</div>
   <div className={`flipper ${turn?'go':''}`} key={n}><div className="side">{img(n)}</div><div className="side bk">{text(next)}</div></div></div><div className="flex justify-center gap-3 mt-6"><button className="btn border border-white/60" disabled={turn||!open} onClick={()=>set((n+6)%7)}>← Previous</button><button className="btn bg-red-700" disabled={turn} onClick={()=>open?setTurn(true):setOpen(true)}>Next →</button></div></section>
}

export function Torch(){
 const move=e=>{const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',`${e.clientX-b.left}px`);e.currentTarget.style.setProperty('--y',`${e.clientY-b.top}px`)}
 return <section onPointerMove={move} onPointerDown={move} className="own plaster"><h2><Say text="Every space deserves a unique identity."/></h2></section>
}
export function Who(){return <section className="own cream px-5 py-24"><div className="max-w-5xl mx-auto"><p className="kicker">02 · Who we are</p><h2 className="text-4xl md:text-7xl mt-4"><Say text="Every wall has something to say. We help it speak."/></h2></div></section>}

export function Switches({values}){
 const [on,set]=useState([]),[last,setLast]=useState(null),all=on.length===values.length
 const flip=i=>{setLast(on.includes(i)?null:i);set(on.includes(i)?on.filter(x=>x!==i):[...on,i])}
 return <section className="own px-4 py-16 text-center bg-[#171210] text-white"><h2 className="text-4xl md:text-6xl"><Say text="Six values. Switch them on."/></h2>
  <div className="meter"><i style={{width:`${on.length/values.length*100}%`}}/></div><p className="text-sm mt-1" data-keep>{on.length} / {values.length}</p>
  <div className={`den ${on.map(i=>'v'+i).join(' ')} ${all?'all':''}`} style={{filter:`brightness(${.6+on.length*.08}) saturate(${.6+on.length*.09})`}}><div className="slats"/><img src={pic('machine',1)} alt=""/><div className="couch"/><div className="rug"/><div className="floorlamp"/><div className="plant"/><div className="glow"/>
   <button onClick={()=>{set(all?[]:values.map((_,i)=>i));setLast(null)}}>{all?'Switch all off':'Switch all on'}</button></div>
  <div className="min-h-20 mt-4">{last===null?<><h3 className="text-xl font-bold">{all?'The room is alive.':'The room is waiting.'}</h3><p className="opacity-70">Press a switch.</p></>:<><h3 className="text-xl font-bold">{values[last].split(': ')[0]}</h3><p className="opacity-70">{values[last].split(': ')[1]}</p></>}</div>
  <div className="board6">{values.map((v,i)=><button key={v} aria-pressed={on.includes(i)} onClick={()=>flip(i)}><i/><span>{v.split(':')[0]}</span></button>)}</div></section>
}
