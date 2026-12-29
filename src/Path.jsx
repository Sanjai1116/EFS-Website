import {useEffect,useRef,useState} from 'react'
const art=(k,n=0)=>`/art/${k}${n}.jpg`
const P=[['Discover','Understand the space, requirements and personal style.'],['Imagine','Explore creative directions and customized possibilities.'],['Design','Develop the selected décor or finish concept.'],['Create','Prepare the chosen solution with attention to detail.'],['Transform','Execute the agreed work and bring the vision into the space.']]
const Sofa=()=><i className="psofa"/>
function Scene({i}){
 const [x,set]=useState(50)
 if(i===0)return <div className="pbox"><div className="proom"><i className="measure"/></div></div>
 if(i===1)return <div className="pstack">{[['wallpaper',1],['machine',2],['mural',0]].map(([k,n])=><img key={k} src={art(k,n)} alt="" loading="lazy"/>)}</div>
 if(i===2)return <div className="pbox"><svg viewBox="0 0 400 300" className="draw"><path pathLength="1" d="M20 20L80 55H320L380 20M80 55V220H320V55M80 220L20 280M320 220L380 280M140 80H260V160H140ZM110 220V185H290V220M125 185V170H275V185M335 100V230M320 100H350L343 75H327Z"/></svg></div>
 if(i===3)return <div className="pbox"><img className="paintin" src={art('handmade',3)} alt="" loading="lazy"/><i className="proller"/></div>
 return <div className="pbox"><div className="proom"><Sofa/></div><div className="proom after" style={{clipPath:`inset(0 0 0 ${x}%)`}}><img src={art('mural',4)} alt="Finished wall"/><Sofa/></div><i className="split" style={{left:x+'%'}}>↔</i><input type="range" value={x} onChange={e=>set(+e.target.value)} aria-label="Slide to compare before and after"/></div>
}
export default function Process(){
 const r=useRef(),[p,set]=useState(0),[seen,setSeen]=useState([])
 useEffect(()=>{const f=()=>{const rows=[...r.current.querySelectorAll('.prow')],m=innerHeight*.65,b=r.current.getBoundingClientRect();set(Math.min(1,Math.max(0,(m-b.top)/b.height)));setSeen(rows.map(e=>e.getBoundingClientRect().top<m))};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 const now=seen.lastIndexOf(true),to=i=>r.current.querySelectorAll('.prow')[i].scrollIntoView({behavior:'smooth',block:'center'})
 return <section className="own pway">
  <div className="phero"><h1>From <em>blank wall</em> to<br/><b><span>finished space</span></b></h1><p>Every project is different. This is the path an idea usually follows.</p><button className="btn bg-[#241416] text-white" onClick={()=>to(0)}>See the five steps</button><div className="chips" aria-hidden="true">{['#8c1c2b','#c96a72','#f1d5d3','#c4a484','#4a3f3a'].map((c,i)=><i key={c} style={{background:c,rotate:`${(i-2)*11}deg`}}/>)}</div></div>
  <div className="ptabs">{P.map(([t],i)=><button key={t} className={i<=now?'on':''} onClick={()=>to(i)}>{t}</button>)}</div>
  <div ref={r} className="ptrail"><div className="pline" style={{height:p*100+'%'}}/>{P.map(([t,d],i)=><div key={t} className={`prow ${seen[i]?'on':''} ${i%2?'flip2':''}`}><div className="pmedia"><Scene i={i}/></div><b>{i+1}</b><div className="ptext"><h3>{t}</h3><p>{d}</p></div></div>)}</div>
  <div className="text-center px-4 py-14"><h2 className="text-3xl md:text-6xl">Let’s Create Something Beautiful.</h2><p className="mt-3">Your space deserves the Elite touch.</p><div className="flex flex-wrap justify-center gap-3 mt-5"><a className="btn bg-red-800 text-white" href="#contact">Discuss Your Space</a><a className="btn border border-black" href="#gallery">View Our Gallery</a></div></div>
 </section>
}
