import {useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {INFO} from './info'
const N='917845957822'
const wa=m=>window.open(`https://wa.me/${N}?text=${encodeURIComponent(m)}`)
const ALL=Object.entries(INFO).flatMap(([k,v])=>v.map(([name],j)=>({id:k+j,k,name,src:`/art/${k}${j}.${k==='statues'?'png':'jpg'}`})))
const ROOMS={All:null,'Living room':['mural','handmade','machine','curtains','wallpaper'],Bedroom:['wallpaper','curtains','blinds','mural'],Pooja:['statues','mural'],Office:['machine','blinds','wallpaper']}
const load=()=>{try{return JSON.parse(localStorage.getItem('efs-fav'))||[]}catch{return[]}}
const field='bg-black/30 border border-white/30 rounded-lg px-3 py-2 w-full'

function MyWall({item}){
 const cv=useRef(),st=useRef({x:.5,y:.45,s:.35,wall:null,art:null,hide:false,pts:new Map()}),[size,setSize]=useState(35),[has,setHas]=useState(false)
 const draw=()=>{const c=cv.current,v=st.current;if(!c)return;const g=c.getContext('2d')
  if(v.wall){c.width=v.wall.width;c.height=v.wall.height;g.drawImage(v.wall,0,0)}else{c.width=1200;c.height=800;g.fillStyle='#d8c3a5';g.fillRect(0,0,1200,800)}
  if(!v.art||v.hide)return;const w=c.width*v.s,h=w*v.art.height/v.art.width
  g.shadowColor='#0008';g.shadowBlur=w*.06;g.shadowOffsetY=w*.04;g.drawImage(v.art,v.x*c.width-w/2,v.y*c.height-h/2,w,h);g.shadowColor='transparent'}
 useEffect(()=>{const i=new Image();i.onload=()=>{st.current.art=i;draw()};i.src=item.src},[item])
 const photo=async e=>{const f=e.target.files[0];if(!f)return
  const b=await createImageBitmap(f),k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas') // shrink big phone photos so it never hangs
  c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);st.current.wall=c;setHas(true);draw()}
 const resize=s=>{st.current.s=Math.min(1,Math.max(.1,s));setSize(Math.round(st.current.s*100));draw()}
 const move=e=>{const v=st.current,p=v.pts.get(e.pointerId);if(!p)return;const r=cv.current.getBoundingClientRect(),q=[e.clientX,e.clientY],o=[...v.pts].find(([i])=>i!==e.pointerId)
  if(o)resize(v.s*Math.hypot(q[0]-o[1][0],q[1]-o[1][1])/(Math.hypot(p[0]-o[1][0],p[1]-o[1][1])||1))
  else{v.x+=(q[0]-p[0])/r.width;v.y+=(q[1]-p[1])/r.height;draw()}
  v.pts.set(e.pointerId,q)}
 const save=share=>cv.current.toBlob(async b=>{const f=new File([b],'my-wall.jpg',{type:'image/jpeg'})
  if(share&&navigator.canShare?.({files:[f]}))return navigator.share({files:[f],text:`How is "${item.name}" for our wall?`}).catch(()=>{})
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)},'image/jpeg',.92)
 const hold=h=>{st.current.hide=h;draw()}
 return <div className="grid gap-3 justify-items-center">
  <label className="btn bg-red-600">📷 Upload your wall photo<input type="file" accept="image/*" onChange={photo} hidden/></label>
  <canvas ref={cv} className="max-w-full max-h-[55vh] rounded-lg touch-none cursor-move" onPointerDown={e=>{e.target.setPointerCapture(e.pointerId);st.current.pts.set(e.pointerId,[e.clientX,e.clientY])}} onPointerMove={move} onPointerUp={e=>st.current.pts.delete(e.pointerId)} onPointerCancel={e=>st.current.pts.delete(e.pointerId)}/>
  <label className="flex gap-3 items-center text-sm">Size<input type="range" min="10" max="100" value={size} onChange={e=>resize(e.target.value/100)}/></label>
  <div className="flex flex-wrap justify-center gap-2"><button className="btn bg-white/15 select-none" onPointerDown={()=>hold(true)} onPointerUp={()=>hold(false)} onPointerLeave={()=>hold(false)}>Hold to see before</button><button className="btn bg-white/15" onClick={()=>save(false)}>⬇ Download</button><button className="btn bg-green-700" onClick={()=>save(true)}>Share</button></div>
  <p className="text-xs opacity-70">{has?'Drag to move. Pinch or use the slider to resize.':'Your photo stays on your phone. It is not uploaded.'} Preview only, not to exact scale.</p>
 </div>
}

function Designs({onTry,onlySaved}){
 const [room,setRoom]=useState('All'),[fav,setFav]=useState(load),[cmp,setCmp]=useState([])
 const keep=f=>{setFav(f);try{localStorage.setItem('efs-fav',JSON.stringify(f))}catch{}}
 const flip=(l,id,max=99)=>l.includes(id)?l.filter(x=>x!==id):[...l,id].slice(-max)
 const list=ALL.filter(a=>onlySaved?fav.includes(a.id):!ROOMS[room]||ROOMS[room].includes(a.k))
 return <div>
  {!onlySaved&&<div className="flex flex-wrap justify-center gap-2 mb-3">{Object.keys(ROOMS).map(r=><button key={r} onClick={()=>setRoom(r)} className={`btn text-sm ${room===r?'bg-red-600':'bg-white/10'}`}>{r}</button>)}</div>}
  {cmp.length>1&&<div className="grid gap-2 mb-4" style={{gridTemplateColumns:`repeat(${cmp.length},1fr)`}}>{cmp.map(id=>{const a=ALL.find(x=>x.id===id);return <figure key={id} className="fr text-center text-sm"><img src={a.src} alt={a.name} className="w-full h-72 object-cover rounded-lg"/><b className="block mt-2">{a.name}</b>{INFO[a.k][+a.id.slice(a.k.length)][1]}</figure>})}</div>}
  {onlySaved&&(list.length?<button className="btn bg-green-700 mb-3" onClick={()=>wa('Hello, I like these designs:\n'+list.map(a=>`• ${a.name} (${a.k})`).join('\n'))}>Send all on WhatsApp</button>:<p>No saved designs yet. Tap ♡ on a design.</p>)}
  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">{list.map(a=><div key={a.id} className="fr bg-white/10 rounded-lg p-2 text-center [content-visibility:auto] [contain-intrinsic-size:auto_240px]">
   <img src={a.src} alt={a.name} loading="lazy" decoding="async" className="h-36 w-full object-contain"/><p className="text-sm my-1">{a.name}</p>
   <div className="flex justify-center gap-1 text-xs"><button aria-label="Save" className="btn !px-3 bg-white/10" onClick={()=>keep(flip(fav,a.id))}>{fav.includes(a.id)?'❤️':'♡'}</button><button className={`btn !px-3 ${cmp.includes(a.id)?'bg-amber-600':'bg-white/10'}`} onClick={()=>setCmp(flip(cmp,a.id,3))}>Compare</button><button className="btn !px-3 bg-red-600" onClick={()=>onTry(a)}>My wall</button></div></div>)}</div>
 </div>
}

function Visit(){
 const send=e=>{e.preventDefault();const d=new FormData(e.target);wa(`Site visit request\nName: ${d.get('n')}\nDate: ${d.get('d')}\nTime: ${d.get('t')}\nArea: ${d.get('a')}`)}
 return <form onSubmit={send} className="grid gap-3 max-w-sm mx-auto"><input name="n" required placeholder="Your name" className={field}/><input name="d" type="date" required min={new Date().toLocaleDateString('en-CA')} className={field}/><input name="t" type="time" required className={field}/><input name="a" required placeholder="Your area" className={field}/><button className="btn bg-green-700">Request on WhatsApp</button></form>
}

const TABS={designs:'Find by room',wall:'Try on my wall',saved:'My shortlist',visit:'Book a visit'}
export default function Tools(){
 const [tab,setTab]=useState(null),[item,setItem]=useState(ALL[0]),[open,setOpen]=useState(false),[door,setDoor]=useState(true)
 const [in3d,setIn3d]=useState(false)
 useEffect(()=>{let o;const t=setInterval(()=>{const el=document.querySelector('.scroll-mt-0');if(!el||el===o?.el)return;o?.io.disconnect();const io=new IntersectionObserver(([e])=>setIn3d(e.intersectionRatio>.4),{threshold:[0,.4,.6]});io.observe(el);o={el,io}},800);return()=>{clearInterval(t);o?.io.disconnect()}},[])
 useEffect(()=>{const t=setTimeout(()=>setDoor(false),1900);return()=>clearTimeout(t)},[])
 useEffect(()=>{document.body.style.overflow=tab?'hidden':'';return()=>{document.body.style.overflow=''}},[tab])
 return <>
  <div className="relative" onPointerEnter={e=>e.pointerType==='mouse'&&setOpen(true)} onPointerLeave={e=>e.pointerType==='mouse'&&setOpen(false)}>
   <button className={`nav ${tab?'active':''}`} onClick={()=>setOpen(!open)}>Tools ▾</button>
   {open&&<div className="absolute right-0 top-full w-44 bg-[#101c22] rounded-xl py-2 z-40">{Object.entries(TABS).map(([k,t])=><button key={k} className="block w-full text-left px-4 py-2 hover:bg-red-600 cursor-pointer" onClick={()=>{setTab(k);setOpen(false)}}>{t}</button>)}</div>}
  </div>
  <Portal>
   {tab&&<div className="fixed inset-0 z-[45] bg-[#17262d] text-white overflow-y-auto overscroll-contain p-4 pb-24">
    <div className="flex flex-wrap items-center justify-center gap-2 mb-4">{Object.entries(TABS).map(([k,t])=><button key={k} onClick={()=>setTab(k)} className={`btn text-sm ${tab===k?'bg-red-600':'bg-white/10'}`}>{t}</button>)}<button className="btn text-sm border border-white/50" onClick={()=>setTab(null)}>✕ Close</button></div>
    <div className="max-w-5xl mx-auto">{tab==='wall'?<><select className={`${field} mb-3 [&>option]:text-black`} value={item.id} onChange={e=>setItem(ALL.find(a=>a.id===e.target.value))}>{ALL.map(a=><option key={a.id} value={a.id}>{a.name} ({a.k})</option>)}</select><MyWall item={item}/></>:tab==='visit'?<Visit/>:<Designs key={tab} onlySaved={tab==='saved'} onTry={a=>{setItem(a);setTab('wall')}}/>}</div>
   </div>}
   <div className={`fixed right-3 bottom-3 z-20 grid gap-2 transition-opacity duration-300 ${in3d?'opacity-0 pointer-events-none':''}`}><a href={`https://wa.me/${N}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-12 h-12 grid place-items-center rounded-full bg-green-600 text-xl shadow-lg">💬</a><a href={`tel:+${N}`} aria-label="Call" className="w-12 h-12 grid place-items-center rounded-full bg-red-600 text-xl shadow-lg">📞</a></div>
   {door&&<div className="intro" onClick={()=>setDoor(false)}><img src="/img/logo.png" alt="Elite Finish Solution"/></div>}
  </Portal>
 </>
}
function Portal({children}){return createPortal(children,document.body)}
