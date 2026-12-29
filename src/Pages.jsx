import {useEffect,useRef,useState} from 'react'
import {scenes} from './data'
import {Say,IDS} from './Video'
import WallView from './WallView'
import {INFO} from './info'
import {more} from './content'
const by=Object.fromEntries(scenes.map(s=>[s.id,s]))
const pic=(id,n=0)=>`/art/${id}${n}.${id==='statues'?'png':'jpg'}`

// each section gets its own opening when it scrolls into view
export function Open({type,children}){
 const r=useRef(),[on,set]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting),{rootMargin:'-5% 0px -20% 0px'});o.observe(r.current);return()=>o.disconnect()},[])
 return <div ref={r} className={`open ${type} ${on?'on':''}`}>{children}<div className="cover" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i} style={{'--i':i}}/>)}</div></div>
}

export function ContactPage(){
 const [pick,set]=useState(null)
 const send=e=>{e.preventDefault();const d=new FormData(e.target),msg=`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}\nFinish: ${pick?by[pick].menu:'Not sure yet'}\n${d.get('msg')}`
  window.open(e.nativeEvent.submitter.value==='mail'?`mailto:mail.elitefinishsolution@gmail.com?subject=Website enquiry&body=${encodeURIComponent(msg)}`:`https://wa.me/917845957822?text=${encodeURIComponent(msg)}`)}
 const input=(n,l,t='text',req=true)=><label className="text-sm font-bold">{l}<input name={n} type={t} required={req} className="line"/></label>
 return <div className="own cream pg-contact">
  <div className="stagehead"><div className="side-curtain l"/><div className="side-curtain r"/><h1><Say text="Let’s talk about your wall"/></h1><p>Pick a finish, share your space, and reach us on WhatsApp or email.</p>
   <button className="redbtn" onClick={()=>document.querySelector('#enquiry').scrollIntoView({behavior:'smooth'})}>Start your enquiry</button></div>
  <div id="enquiry" className="max-w-6xl mx-auto px-5 py-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] scroll-mt-24">
   <div><div className="preview"><span>{pick?by[pick].menu:'Pick a finish to see it here'}</span>{pick&&<img key={pick} src={pic(pick)} alt="" className="pop"/>}<b/></div>
    <a href="tel:+917845957822" className="block text-3xl font-bold mt-6 underline decoration-red-600">+91 7845957822</a><a className="underline" href="mailto:mail.elitefinishsolution@gmail.com">mail.elitefinishsolution@gmail.com</a>
    <address className="not-italic mt-3 text-sm">T1-1502, 15th Floor, Lake Durga<br/>West Balaji Nagar, Kallikuppam<br/>Ambattur, Chennai<br/>Tamil Nadu – 600053</address>
    <a className="underline text-sm" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Lake+Durga+West+Balaji+Nagar+Kallikuppam+Ambattur+Chennai+600053">Get directions</a></div>
   <form onSubmit={send} className="grid gap-5 sm:grid-cols-2 content-start">{input('name','Name')}{input('phone','Phone','tel')}{input('email','Email','email',false)}
    <div className="sm:col-span-2"><p className="text-sm font-bold mb-2">Pick what goes on your wall</p><div className="flex flex-wrap gap-2">{IDS.map(id=><button type="button" key={id} aria-pressed={pick===id} onClick={()=>set(id)} className="chip"><img src={pic(id)} alt=""/>{by[id].menu}</button>)}<button type="button" aria-pressed={!pick} onClick={()=>set(null)} className="chip !pl-4">Not sure yet</button></div></div>
    <label className="sm:col-span-2 text-sm font-bold">Message<textarea name="msg" rows="4" className="line"/></label>
    <div className="sm:col-span-2 flex flex-wrap gap-3"><button value="wa" className="redbtn !bg-green-500 !text-black">Send on WhatsApp</button><button value="mail" className="redbtn !bg-black">Write Email →</button></div></form></div>
  <div className="max-w-6xl mx-auto px-5 pb-16"><h2 className="text-4xl md:text-6xl mb-6"><Say text="What happens next"/></h2><div className="grid gap-6 md:grid-cols-3">
   {[['We call you','We talk through your space and the finish you have in mind.'],['Site visit','We see the wall, take measurements and discuss options.'],['Your quote','You get a quote for the design you choose.']].map(([t,d],i)=><div key={t} className="border-t-2 border-red-600 pt-4"><b className="text-3xl">{i+1}</b><h3 className="text-xl">{t}</h3><p className="text-sm">{d}</p></div>)}</div></div></div>
}

export function Viewer({id,i,set,counts}){return <WallView src={pic(id,i)} info={INFO[id][i]} onClose={()=>set(null)} onStep={d=>set([id,(i+d+counts[id])%counts[id]])}/>}
export function Gallery({counts}){
 const [f,set]=useState('all'),[v,setV]=useState(null)
 const items=IDS.filter(id=>f==='all'||f===id).flatMap(id=>Array.from({length:counts[id]},(_,i)=>[id,i]))
 return <section className="own cream px-4 pt-36 pb-16"><div className="max-w-6xl mx-auto"><h1 className="text-5xl md:text-8xl"><Say text="Gallery"/></h1><p className="max-w-md mt-3">Tap any design to see it on a wall with your own wall colour and texture.</p>
  <div className="flex gap-4 overflow-x-auto my-6 text-sm font-bold">{['all',...IDS].map(id=><button key={id} onClick={()=>set(id)} className={`shrink-0 pb-1 border-b-2 cursor-pointer ${f===id?'border-red-600':'border-transparent'}`}>{id==='all'?'All':by[id].menu}</button>)}</div>
  <div key={f} className="columns-2 md:columns-3 gap-4">{items.map(([id,i],n)=><figure key={id+i} className="hang zoom mb-4" style={{animationDelay:`${n%9*90}ms`}}><button onClick={()=>setV([id,i])} className="block w-full overflow-hidden cursor-pointer"><img src={pic(id,i)} alt={INFO[id][i]?.[0]} loading="lazy" className="w-full"/></button><figcaption><b>{INFO[id][i]?.[0]}</b><br/>{by[id].menu}</figcaption></figure>)}</div></div>
  {v&&<Viewer id={v[0]} i={v[1]} set={setV} counts={counts}/>}</section>
}

export function Services({counts,go}){
 const [id,set]=useState(null),[v,setV]=useState(null),r=useRef(),more_=useRef(),[seen,setSeen]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>setSeen(e.isIntersecting),{rootMargin:'-10% 0px'});o.observe(r.current);return()=>o.disconnect()},[])
 const pick=k=>{set(k);setTimeout(()=>more_.current?.scrollIntoView({behavior:'smooth'}),60)}
 return <section className="own cream px-4 pt-32 pb-16"><div className="max-w-6xl mx-auto"><h1 className="text-4xl md:text-7xl text-center mb-8"><Say text="Choose what your space needs"/></h1>
  <div ref={r} className={`svc ${seen?'clear':''}`}>{IDS.map((k,i)=><button key={k} aria-pressed={id===k} onClick={()=>pick(k)} style={{transitionDelay:`${i*110}ms`}}><img src={pic(k)} alt=""/><span>{by[k].menu}</span></button>)}</div>
  <div ref={more_} className="scroll-mt-28">{id&&<div key={id} className="stepin pt-10"><h2 className="text-3xl md:text-5xl">{by[id].menu}</h2><p className="my-3 max-w-2xl">{more[id].intro}</p>
   <ul className="flex flex-wrap gap-2 text-xs">{by[id].list.map(l=><li key={l} className="border border-black/20 rounded-full px-3 py-1">{l}</li>)}</ul>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">{Array.from({length:counts[id]},(_,i)=><figure key={i} className="hang zoom" style={{animationDelay:`${i*120}ms`}}><button onClick={()=>setV([id,i])} className="block w-full overflow-hidden cursor-pointer"><img src={pic(id,i)} alt={INFO[id][i]?.[0]} className="w-full aspect-[3/4] object-cover"/></button><figcaption><b>{INFO[id][i]?.[0]}</b></figcaption></figure>)}</div>
   <button className="redbtn mt-6" onClick={()=>go(id)}>Full {by[id].menu} page →</button></div>}</div></div>
  {v&&<Viewer id={v[0]} i={v[1]} set={setV} counts={counts}/>}</section>
}

export function WhyUs(){
 const r=useRef(),[n,set]=useState(0)
 useEffect(()=>{const f=()=>{const b=r.current.getBoundingClientRect();set(Math.min(6,Math.max(0,Math.ceil((innerHeight*.35-b.top)/Math.max(1,b.height-innerHeight)*6.6))))};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <section ref={r} className="own cream text-center" style={{height:'340svh'}}><div className="sticky top-0 h-svh flex flex-col justify-center px-3 pt-20 overflow-hidden"><p className="kicker">Why Us</p><h2 className="text-3xl md:text-6xl mt-2"><Say text="Why choose us"/></h2>
  <div className="arches seq">{by.why.list.map((l,i)=>{const [t,d]=l.split(': ');return <div key={t} className={i<n?'in':''}><b>0{i+1}</b><h3>{t}</h3><p>{d}</p></div>})}</div></div></section>
}

export function TellUs(){
 const send=e=>{e.preventDefault();const d=new FormData(e.target),msg=['name','phone','email','service','msg'].map(k=>`${k}: ${d.get(k)}`).join('\n')
  window.open(e.nativeEvent.submitter.value==='mail'?`mailto:mail.elitefinishsolution@gmail.com?subject=Enquiry&body=${encodeURIComponent(msg)}`:`https://wa.me/917845957822?text=${encodeURIComponent(msg)}`)}
 const inp=(n,l,t='text',req=true)=><label className="font-bold text-sm">{l}<input name={n} type={t} required={req} className="line"/></label>
 return <section className="own cream px-5 pt-36 pb-16"><div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2">
  <div><h1 className="text-5xl md:text-7xl"><Say text="Tell us about your space"/></h1>
   {[['tel:+917845957822','+91 7845957822','Call us'],['https://wa.me/917845957822','Chat on WhatsApp','Quickest reply'],['mailto:mail.elitefinishsolution@gmail.com','mail.elitefinishsolution@gmail.com','Email'],['https://www.google.com/maps/search/?api=1&query=Kallikuppam+Ambattur+Chennai+600053','T1-1502, 15th Floor, Lake Durga, West Balaji Nagar, Kallikuppam, Ambattur, Chennai – 600053','Get directions']].map(([h,t,s],i)=><a key={h} href={h} target="_blank" rel="noreferrer" className="way" style={{animationDelay:`${.3+i*.15}s`}}><small>{s}</small>{t}</a>)}</div>
  <form onSubmit={send} className="grid gap-5 sm:grid-cols-2 content-start">{inp('name','Name')}{inp('phone','Phone','tel')}{inp('email','Email','email',false)}
   <label className="font-bold text-sm">Service interested in<select name="service" className="line">{['Choose a service',...IDS.map(k=>by[k].menu)].map(o=><option key={o}>{o}</option>)}</select></label>
   <label className="sm:col-span-2 font-bold text-sm">Message<textarea name="msg" rows="4" className="line"/></label>
   <div className="sm:col-span-2 flex flex-wrap gap-3"><button value="wa" className="redbtn !bg-green-500 !text-black">Send on WhatsApp</button><button value="mail" className="redbtn !bg-black">Send Email →</button></div></form></div></section>
}

export {default as Inspire} from './Room'
export {default as Process} from './Path'
