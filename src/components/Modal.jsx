import {useEffect,useState} from 'react';import {useStore} from '../store.jsx';import {stream} from '../data.js';import {useTmdb,img} from '../poster.js';import {Poster} from './Card.jsx';
const fmt=d=>d?new Date(d+'T00:00').toLocaleDateString('en',{year:'numeric',month:'long',day:'numeric'}):'Release date unconfirmed';
export default function Modal({t,onClose}){
  const {w,f,i,toggleWatched,toggleFav,setInterest}=useStore();const d=useTmdb(t);const [shown,setShown]=useState(false);const up=t.status!=='released';
  useEffect(()=>{setShown(true);const k=e=>e.key==='Escape'&&close();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  const close=()=>{setShown(false);setTimeout(onClose,200)};const b=img(d?.back,'w780');
  return <div className={`scrim ${shown?'in':''}`} onClick={close}><div className="modal" role="dialog" aria-modal="true" aria-label={t.title} onClick={e=>e.stopPropagation()}>
    <button className="x" aria-label="Close" onClick={close}>×</button>
    <div className="hero" style={b?{backgroundImage:`url(${b})`}:{}}><div style={{width:140}}><Poster t={t}/></div></div>
    <div className="mbody"><h2>{t.title}</h2>
      <div className="chipset"><span className="mchip g">{t.isSeries?'Series':t.type==='A'?'Animated film':'Movie'}</span><span className="mchip">{fmt(t.date)}{up&&t.date?' · Upcoming':''}</span><span className="mchip">▶ {stream(t)}</span></div>
      <h4>What happens</h4><p>{t.story}</p>
      {t.chars&&<><h4>Main characters</h4><div className="chipset">{t.chars.split(', ').map(c=><span className="mchip" key={c}>{c}</span>)}</div></>}
      <div className="row"><button className={f[t.id]?'on':''} onClick={()=>toggleFav(t.id)}>{f[t.id]?'♥ Favorited':'♡ Favorite'}</button>
        <button disabled={up} className={w[t.id]?'on blue':''} onClick={()=>toggleWatched(t.id)}>{w[t.id]?'✓ Watched':'Mark watched'}</button>
        <button className={i[t.id]==='yes'?'on blue':''} onClick={()=>setInterest(t.id,'yes')}>Interested</button>
        <button className={i[t.id]==='no'?'on gold':''} onClick={()=>setInterest(t.id,'no')}>Not interested</button></div></div></div></div>;
}
