import {useEffect} from 'react'
// gentle background shift that follows the mouse
export default function Fx(){
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  let raf=0
  const move=e=>{if(e.pointerType!=='mouse'||raf)return;raf=requestAnimationFrame(()=>{raf=0;document.querySelectorAll('.kenburns').forEach(k=>{k.style.setProperty('--mx',e.clientX/innerWidth-.5);k.style.setProperty('--my',e.clientY/innerHeight-.5)})})}
  addEventListener('pointermove',move);return()=>removeEventListener('pointermove',move)},[])
 return null
}
