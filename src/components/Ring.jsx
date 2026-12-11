import {useEffect,useState} from 'react';
export const useCount=n=>{const [v,setV]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){setV(n);return}
  let f,s,from=v;const go=ts=>{s??=ts;const p=Math.min((ts-s)/700,1);setV(Math.round(from+(n-from)*p));if(p<1)f=requestAnimationFrame(go)};f=requestAnimationFrame(go);return()=>cancelAnimationFrame(f)},[n]);return v};
export const Stat=({l,v})=>{const c=useCount(v);return <div className="panel"><b>{c}</b><span>{l}</span></div>};
export default function Ring({pct}){const [p,setP]=useState(0),c=useCount(Math.round(pct));
  useEffect(()=>{const r=requestAnimationFrame(()=>setP(pct));return()=>cancelAnimationFrame(r)},[pct]);
  return <svg viewBox="0 0 120 120" className="ring"><circle cx="60" cy="60" r="52" className="trk"/><circle cx="60" cy="60" r="52" className="val" style={{strokeDasharray:326.7,strokeDashoffset:326.7*(1-p/100)}}/><text x="60" y="66" textAnchor="middle">{c}%</text></svg>}
