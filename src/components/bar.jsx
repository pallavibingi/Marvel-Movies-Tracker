import {useEffect,useState} from 'react';
export default function Bar({label,done,total}){const pct=total?done/total*100:0,[p,setP]=useState(0);
  useEffect(()=>{const r=requestAnimationFrame(()=>setP(pct));return()=>cancelAnimationFrame(r)},[pct]);
  return <div className="pb"><div className="pbar"><i style={{width:p+'%'}}/></div><small>{label}</small></div>}
