import {useContext,useEffect,useRef,useState} from 'react'
import useLang,{Lang,tr} from './lang'
import {scenes} from './data'
import {more,STEPS} from './content'
import View3D from './View3D'
import Fx from './Fx'
import Tools from './Tools'
import WallView from './WallView'
import {INFO} from './info'
import {BuildWall,Samples,Faq} from './Show'
import {WallTour,HowWeWork,ServiceBoard,WallSize,Book,Torch,Who,Switches,Say} from './Video'
import {Measure,Materials} from './More'
import {Open,ContactPage,Gallery,Inspire,Process,Services as ServicePage,WhyUs,TellUs} from './Pages'

const by=Object.fromEntries(scenes.map(s=>[s.id,s]))
const counts={mural: 5, wallpaper: 5, handmade: 5, machine: 3, curtains: 4, statues: 4, blinds: 5}
const ids=Object.keys(counts)
export const art=(id,n)=>`/art/${id}${n}.${id==='statues'?'png':'jpg'}`
const route=()=>{const h=location.hash.slice(1).replace(/^why$/,'services');return by[h]&&h!=='view3d'&&h!=='contact'||h==='contact'||h==='start'||h==='gallery'||h==='process'?h:'home'}
const go=h=>{if(location.hash.slice(1)===h)scrollTo({top:0,behavior:'smooth'});else location.hash=h}

// 3D tilt that follows the pointer
const tilt={onPointerMove:e=>{const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
  el.style.transform=`perspective(800px) rotateY(${x*16}deg) rotateX(${-y*16}deg) translateZ(14px)`},
 onPointerLeave:e=>e.currentTarget.style.transform=''}
function Reveal({children,i=0}){
 const r=useRef(),[on,set]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.intersectionRatio>=.1)set(true);else if(!e.isIntersecting)set(false)},{threshold:[0,.1]});o.observe(r.current);return()=>o.disconnect()},[])
 return <div ref={r} className={`reveal ${on?'in':''}`} style={{transitionDelay:`${i%4*90}ms`}}>{children}</div>
}
function Fly({text,delay=0}){
 let n=0
 const ta=useContext(Lang),t=ta?tr(text):text,seg=new Intl.Segmenter('ta')
 return <span key={t} data-keep aria-label={t}>{t.split(' ').map((w,i)=><span key={i} aria-hidden="true"><span className="inline-block whitespace-nowrap">{Array.from(seg.segment(w),x=>x.segment).map((c,j)=>{const k=n++
  return <span key={j} className={`letter ${['fromL','fromB','fromR'][k%3]}`} style={{animationDelay:`${delay+k*.04}s`}}>{c}</span>})}</span> </span>)}</span>
}
const Title=({k,children,sub})=><Reveal><p className="kicker">{k}</p><h2 className="text-3xl md:text-5xl mt-2">{typeof children==='string'?<Say text={children}/>:children}</h2>{sub&&<p className="mt-3 text-white/75 max-w-2xl mx-auto">{sub}</p>}</Reveal>
const Card=({i,title,text,img,onClick})=><Reveal i={i}><div {...tilt} onClick={onClick} className={`card h-full ${onClick?'cursor-pointer':''}`}>
 {img&&<img src={img} alt={title} loading="lazy" className="w-full aspect-video object-cover rounded-xl mb-4"/>}
 <h3 className="text-lg font-semibold text-amber-300">{title}</h3>{text&&<p className="mt-2 text-sm text-white/75">{text}</p>}{onClick&&<p className="mt-3 text-sm text-red-400">Explore →</p>}</div></Reveal>
const Wrap=({children})=><section className="max-w-6xl mx-auto px-5 py-14 text-center">{children}</section>
const Grid=({children})=><div className="grid gap-5 mt-8 sm:grid-cols-2 lg:grid-cols-3 text-left">{children}</div>
const Banner=({id})=>{const s=by[id];return <div data-replay className="relative h-[70svh] overflow-hidden grid place-items-center text-center px-5">
 <img src={`/img/${id}.jpg`} alt="" className="kenburns absolute inset-0 w-full h-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#2a0f14] via-black/55 to-black/60"/>
 <div className="relative max-w-3xl pt-20"><p className="kicker">{s.kicker}</p><h1 className="text-4xl md:text-7xl my-3"><Fly text={s.title}/></h1><p className="text-white/85">{s.text}</p></div></div>}
const Bullets=({list})=><Grid>{list.map((l,i)=>{const [t,d]=l.split(': ');return <Card key={l} i={i} title={t} text={d}/>})}</Grid>
const Services=()=><Grid>{ids.map((id,i)=><Card key={id} i={i} title={by[id].menu} text={by[id].kicker} img={`/t/${id}.jpg`} onClick={()=>go(id)}/>)}</Grid>
const Steps=()=><Wrap><Title k="How we work">From idea to finished wall</Title><Grid>{STEPS.map(([t,d],i)=><Card key={t} i={i} title={`${i+1}. ${t}`} text={d}/>)}</Grid></Wrap>

// hover (or tap) turns the photo around to show its details
function Flip({src,info:[name,text],onView}){
 const [on,set]=useState(false)
 return <div className={`flip ${on?'on':''}`} onPointerEnter={e=>e.pointerType==='mouse'&&set(true)} onPointerLeave={e=>e.pointerType==='mouse'&&set(false)} onClick={()=>set(!on)}>
  <div className="flip-in"><img src={src} alt={name} className="face front object-contain"/>
   <div className="face back"><h3 className="text-xl text-amber-200 font-semibold">{name}</h3><p className="text-sm text-white/85">{text}</p>
    <button className="btn bg-green-700" onFocus={()=>set(true)} onClick={e=>{e.stopPropagation();onView()}}>See it on a wall</button></div></div></div>
}
function Contact(){
 const send=e=>{e.preventDefault();const d=new FormData(e.target),msg=`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\n${d.get('msg')}`
  window.open(e.nativeEvent.submitter.value==='mail'?`mailto:mail.elitefinishsolution@gmail.com?subject=Website enquiry&body=${encodeURIComponent(msg)}`:`https://wa.me/917845957822?text=${encodeURIComponent(msg)}`)}
 const c=by.contact
 return <footer id="contact-block" className="relative border-t border-amber-700/40"><img src="/img/contact.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-20"/>
  <div className="relative max-w-6xl mx-auto px-5 py-14 grid gap-8 md:grid-cols-2">
   <Reveal><p className="kicker">{c.kicker}</p><h2 className="text-3xl md:text-4xl my-3">{c.title}</h2><p className="text-white/80">{c.text}</p>
    <ul className="mt-4 space-y-1 text-sm">{c.list.map(l=><li key={l}>{l}</li>)}</ul>{c.line&&<p className="mt-4 border-l-4 border-red-500 pl-4 text-red-400 font-semibold">{c.line}</p>}</Reveal>
   <Reveal i={1}><form onSubmit={send} className="card grid gap-3 text-sm">
    <input name="name" required placeholder="Your name" className="field"/><input name="phone" required type="tel" placeholder="Phone number" className="field"/>
    <textarea name="msg" required rows="3" placeholder="Tell us about your space" className="field"/>
    <div className="flex flex-wrap gap-2"><button value="wa" className="btn bg-green-600">Send on WhatsApp</button><button value="mail" className="btn bg-red-600">Send Email</button></div></form></Reveal>
  </div></footer>
}

export default function App(){
 const [page,setPage]=useState(route),[svc,setSvc]=useState('mural'),[start,setStart]=useState(null),[open,setOpen]=useState(false),[big,setBig]=useState(null),[seen,setSeen]=useState(false),[burger,setBurger]=useState(false)
 const room=useRef(),[ta,setTa]=useLang()
 useEffect(()=>{history.scrollRestoration='manual'
  if(location.hash)history.replaceState(null,'',location.pathname) // refresh always opens Home
  setPage('home')
  const f=()=>{setPage(route());setOpen(false);setBig(null);scrollTo({top:0,behavior:'instant'})};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 useEffect(()=>{if(page!=='home'){setSeen(false);return}
  const o=new IntersectionObserver(([e])=>setSeen(e.isIntersecting));o.observe(room.current)
  if(start!==null)setTimeout(()=>{room.current?.scrollIntoView({behavior:'smooth'});setStart(null)},400)
  return()=>o.disconnect()},[page])
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.classList.add('off');else if(e.intersectionRatio>=.15)e.target.classList.remove('off')}),{threshold:[0,.15]})
  document.querySelectorAll('[data-replay]').forEach(el=>o.observe(el));return()=>o.disconnect()},[page])
 const to3d=id=>{if(id){setSvc(id);setStart(id)}else setStart(null);if(page==='home')room.current.scrollIntoView({behavior:'smooth'});else{if(!id)setStart('');go('home')}}
 const s=by[page],m=more[page]
 const moved=useRef(false);if(page!=='home')moved.current=true
 const here=h=>page===h&&!(h==='home'&&seen)
 const link=(h,t)=><button onClick={()=>{go(h);if(h==='home')scrollTo({top:0,behavior:'smooth'})}} aria-current={here(h)?'page':undefined} className={`nav ${here(h)?'active':''}`}>{t}</button>
 return <Lang.Provider value={ta}><div className="min-h-screen overflow-x-clip">
  <Fx/>
  <div key={page} className={`wipe ${moved.current?'run':''}`}/>
  <header className="fixed top-0 inset-x-0 z-20 flex flex-wrap items-center justify-between gap-2 p-3 md:px-10 bg-[#2a0f14]/95">
   <img src="/img/logo.png" alt="EFS" onClick={()=>go('home')} className="h-10 md:h-14 rounded-lg cursor-pointer"/>
   <button className="md:hidden ml-auto font-bold py-2 cursor-pointer" onClick={()=>setBurger(!burger)}>{burger?'Close ✕':'Menu ☰'}</button>
   <nav onClick={e=>{if(!/▾/.test(e.target.textContent))setBurger(false)}} className={`${burger?'openm ':''}flex flex-wrap items-center gap-2 md:gap-5 text-[11px] md:text-base`}>
    {link('home','Home')}{link('about','About Us')}
    <div className="md:relative" onPointerEnter={e=>e.pointerType==='mouse'&&setOpen(true)} onPointerLeave={e=>e.pointerType==='mouse'&&setOpen(false)}>
     <button className={`nav ${ids.includes(page)||page==='services'?'active':''}`} onClick={()=>{setOpen(false);setBurger(false);go('services')}}>Services ▾</button>
     {open&&<div className="drop absolute top-full left-1/2 -translate-x-1/2 w-56 rounded-xl bg-black/95 py-2">{['services',...ids].map(i=><button key={i} onClick={()=>{go(i);setOpen(false)}} className="block w-full text-left px-4 py-2 cursor-pointer hover:bg-red-600">{by[i].menu}</button>)}</div>}
    </div>
    {link('gallery','Gallery')}{link('process','Our Process')}<button className={`nav ${page==='home'&&seen?'active':''}`} onClick={()=>to3d()}>3D View</button><Tools/>
    <button className={`btn max-md:!px-2 max-md:!py-1 border ${page==='contact'?'bg-red-600 border-red-600':'border-white/50'}`} onClick={()=>go('contact')}>Contact Us</button>
    <button className="start" onClick={()=>go('start')}>Start Your Project<b>→</b></button>
    <button className="nav" data-keep onClick={()=>setTa(!ta)}>{ta?'English':'தமிழ்'}</button>
   </nav>
  </header>

  <main key={page} className={`page p-${page}`} onPointerDown={e=>e.target.tagName==='IMG'&&e.target.classList.add('clear')}>
   {page==='home'&&<>
    <div data-replay className="relative min-h-svh overflow-hidden flex items-center px-5 md:px-16">
     <img src="/img/home.jpg" alt="" className="kenburns home absolute inset-0 w-full h-full object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent"/>
     <div className="relative max-w-3xl pt-24 pb-10"><p className="kicker"><Fly text={s.kicker}/></p>
      <h1 className="text-4xl md:text-7xl my-4"><Fly text={s.title} delay={.3}/></h1>
      <p className="rise">{s.text}</p><p className="rise mt-3 text-white/75">{more.home.intro}</p>
      <div className="rise flex flex-wrap gap-3 mt-6"><button className="btn bg-red-600" onClick={()=>to3d()}>Design in 3D →</button><button className="btn border border-amber-500" onClick={()=>go('services')}>Our Services</button></div></div>
    </div>
    <WallTour go={go}/>
    <div ref={room} className="relative h-[100svh] min-h-[600px] pt-24 md:pt-24 bg-[#2a0f14] scroll-mt-0"><div className="relative h-full"><View3D active={seen} service={svc} setService={setSvc} start={start||null}/></div></div>
   </>}
   {page==='home'&&<><Open type="curtain"><Materials go={go}/></Open><Open type="shutter"><Samples go={go}/></Open><Open type="bricks"><BuildWall list={by.why.list}/></Open><HowWeWork/><WallSize/><Book go={go}/><Faq/></>}
   {page==='services'&&<><ServicePage counts={counts} go={go}/><WhyUs/><Open type="shutter"><Measure/></Open></>}
   {page==='about'&&<><Banner id="about"/><Who/><Wrap><Title k="Who we are" sub={more.about.intro}>Spaces with character</Title><Bullets list={s.list}/></Wrap>
    <Wrap><Title k={by.vision.kicker}>{by.vision.title}</Title><Bullets list={[by.vision.text,by.vision.list[0]||by.vision.line].filter(Boolean)}/></Wrap>
    <Wrap><Title k={by.values.kicker}>{by.values.title}</Title><Bullets list={by.values.list}/></Wrap><Inspire/><Torch/><Switches values={by.values.list}/></>}
   {page==='why'&&<><Banner id="why"/><Wrap><Title k="The difference" sub={more.why.intro}>Why choose us</Title><Bullets list={s.list}/></Wrap><BuildWall list={s.list}/><Measure/></>}
   {ids.includes(page)&&<><Banner id={page}/>
    <Wrap><Title k="Overview" sub={m.intro}>{s.line}</Title><Bullets list={s.list}/></Wrap>
    <Wrap><Title k="Where it works best">Ideal spaces</Title><Bullets list={m.spaces}/></Wrap>
    <Wrap><Title k="Gallery">Design ideas</Title><Grid>{Array.from({length:counts[page]},(_,j)=><Reveal key={page+j} i={j}><Flip src={art(page,j)} info={INFO[page][j]} onView={()=>setBig(j)}/></Reveal>)}</Grid>
     <button className="btn bg-red-600 mt-8" onClick={()=>to3d(page)}>View in 3D →</button></Wrap>
    <Wrap><Title k="Good to know">Care and planning</Title><Bullets list={m.tips}/></Wrap></>}
   {page==='contact'&&<TellUs/>}
   {page==='start'&&<ContactPage/>}
   {page==='gallery'&&<Gallery counts={counts}/>}
   {page==='process'&&<Process/>}
  </main>
  {page!=='contact'&&page!=='start'&&<Contact/>}
  <div className="sitefoot"><div><img src="/img/logo.png" alt="Elite Finish Solution"/><p>Dream It.<br/>Design It. Live It.</p></div>
   <div><h3>Explore</h3>{[['home','Home'],['about','About'],['services','Services'],['gallery','Gallery'],['process','Our Process'],['contact','Contact']].map(([h,t])=><button key={h} onClick={()=>go(h)}>{t}</button>)}</div>
   <div><h3>Services</h3>{ids.map(h=><button key={h} onClick={()=>go(h)}>{by[h].menu}</button>)}</div>
   <small>© 2026 Elite Finish Solution. Interior images on this site are design inspiration unless marked as completed projects.</small></div>
  {big!==null&&<WallView src={art(page,big)} info={INFO[page][big]} onClose={()=>setBig(null)} onStep={d=>setBig((big+d+counts[page])%counts[page])}/>}
 </div></Lang.Provider>
}
