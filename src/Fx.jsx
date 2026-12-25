import {useEffect} from 'react'
// gentle background shift that follows the mouse
export default function Fx(){
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const move=e=>{const s=document.documentElement.style;s.setProperty('--mx',e.clientX/innerWidth-.5);s.setProperty('--my',e.clientY/innerHeight-.5)}
  addEventListener('pointermove',move);return()=>removeEventListener('pointermove',move)},[])
 return null
}
