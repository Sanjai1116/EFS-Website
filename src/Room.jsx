import {useEffect,useRef,useState} from 'react'
const art=(k,n=0)=>`/art/${k}${n}.${k==='statues'?'png':'jpg'}`
const STEPS=[['Murals','mural'],['Wallpapers','wallpaper'],['Handmade art','handmade'],['Machine art','machine'],['Blinds','blinds'],['Curtains','curtains'],['Statues','statues']]
const Img=({k,n,...p})=><image href={art(k,n)} preserveAspectRatio="xMidYMid slice" {...p}/>
// a drawn room: each scroll step sketches one service in, then fills it with colour
export default function Inspire(){
 const r=useRef(),[k,set]=useState(0)
 useEffect(()=>{const f=()=>{const b=r.current.getBoundingClientRect();set(Math.min(7,Math.max(0,Math.floor(-b.top/Math.max(1,b.height-innerHeight)*8.3))))};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 const jump=i=>{const b=r.current.getBoundingClientRect();scrollTo({top:scrollY+b.top+(b.height-innerHeight)*(i+1.5)/8.3,behavior:'smooth'})}
 const lay=(i,outline,children)=><g className={`lay ${k>i?'on':''}`}><path className="pen" pathLength="1" d={outline}/><g className="ink2">{children}</g></g>
 return <section ref={r} className="own insp text-center" style={{height:'520svh'}}><div className="sticky top-0 h-svh overflow-hidden flex flex-col items-center justify-center px-3 pt-16">
  <p className="kicker">Design inspiration</p>
  <div className="roomframe"><svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Sample room">
   <defs><clipPath id="disc"><circle cx="500" cy="180" r="105"/></clipPath><pattern id="paper" width="170" height="280" patternUnits="userSpaceOnUse"><Img k="wallpaper" n={2} width="170" height="280"/></pattern><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b98d62"/><stop offset="1" stopColor="#d9b48a"/></linearGradient></defs>
   <rect width="1000" height="560" fill="#e9e4da"/><path d="M0 0H1000L850 50H150Z" fill="#f6f3ec"/><path d="M0 0L150 50V420L0 530Z" fill="#d8d2c6"/><path d="M1000 0L850 50V420L1000 530Z" fill="#ded8cc"/><path d="M0 530L150 420H850L1000 530V560H0Z" fill="url(#floor)"/>
   {lay(1,'M150 50H850V420H150Z',<rect x="150" y="50" width="700" height="370" fill="url(#paper)"/>)}
   {lay(0,'M395 180a105 105 0 1 0 210 0a105 105 0 1 0-210 0',<Img k="mural" n={1} x="395" y="75" width="210" height="210" clipPath="url(#disc)"/>)}
   {lay(2,'M205 90h70v85h-70zM205 188h70v85h-70z',[0,1].map(j=><g key={j}><rect x="205" y={90+j*98} width="70" height="85" fill="#fbf8f1" stroke="#2b221c" strokeWidth="4"/><Img k="handmade" n={j} x="213" y={98+j*98} width="54" height="69"/></g>))}
   {lay(3,'M700 100h100v150H700z',<><rect x="700" y="100" width="100" height="150" fill="#2b221c"/><Img k="machine" n={1} x="706" y="106" width="88" height="138"/></>)}
   <path d="M875 90L965 60V420L875 385Z" fill="#cfe0e8" stroke="#8a6a4a" strokeWidth="6"/>
   {lay(4,'M875 90L965 60V280L875 270Z',<Img k="blinds" n={1} x="875" y="55" width="90" height="230" style={{clipPath:'polygon(0 16%,100% 0,100% 100%,0 93%)'}}/>)}
   {lay(5,'M850 60h30v370h-30zM955 30h35v440h-35z',<><Img k="curtains" n={3} x="848" y="62" width="34" height="370"/><Img k="curtains" n={3} x="952" y="30" width="40" height="445"/><path d="M835 68L998 26" stroke="#5a4030" strokeWidth="7"/></>)}
   <g className="rsofa"><ellipse cx="500" cy="482" rx="250" ry="18" fill="#0003"/><rect x="315" y="300" width="370" height="110" rx="28" fill="#ded5c6"/><rect x="285" y="350" width="60" height="115" rx="22" fill="#d3c9b8"/><rect x="655" y="350" width="60" height="115" rx="22" fill="#d3c9b8"/><rect x="340" y="385" width="158" height="62" rx="14" fill="#e9e1d3"/><rect x="502" y="385" width="158" height="62" rx="14" fill="#e9e1d3"/><rect x="335" y="440" width="330" height="28" rx="8" fill="#cfc4b2"/><rect x="355" y="335" width="90" height="62" rx="18" fill="#c9bba6" transform="rotate(-9 400 366)"/><rect x="555" y="335" width="90" height="62" rx="18" fill="#c9bba6" transform="rotate(9 600 366)"/><path d="M345 468v14M655 468v14" stroke="#5a3d28" strokeWidth="9"/></g>
   <path d="M180 395h90M195 398l-12 75M255 398l12 75" stroke="#8a5f3c" strokeWidth="9"/>
   {lay(6,'M200 300h50v92h-50z',<image href={art('statues')} x="195" y="296" width="60" height="98" preserveAspectRatio="xMidYMax meet"/>)}
  </svg></div>
  <h2 className="text-xl md:text-4xl max-w-3xl mt-4">We don’t just decorate spaces; we give them character.</h2>
  <div className="flex flex-wrap justify-center gap-3 md:gap-5 mt-3 text-xs md:text-base">{STEPS.map(([n],i)=><button key={n} onClick={()=>jump(i)} className={`pb-1 border-b-3 cursor-pointer ${k-1===i?'border-red-600 font-bold':'border-transparent'}`}>{n}</button>)}</div>
 </div></section>
}
