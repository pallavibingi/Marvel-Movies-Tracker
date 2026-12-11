import {useRef,useState} from 'react';import {useStore} from '../store.jsx';import {label,stream} from '../data.js';import {useTmdb,img,fallbackBg} from '../poster.js';
export const Poster=({t,w})=>{const d=useTmdb(t),u=img(d?.poster,w),[ld,setLd]=useState(false);
  return <div className={`poster ${u&&!ld?'sk':''}`} style={{background:fallbackBg(t)}}>{u?<img src={u} alt={t.title} loading="lazy" decoding="async" onLoad={()=>setLd(true)} style={{opacity:ld?1:0}}/>:<span>{t.title}</span>}</div>};
export const statusText=t=>t.status==='released'?'Released':t.status==='upcoming'?`Upcoming · ${t.date}`:'Release date unconfirmed';
export default function Card({t,onOpen,idx=0,removable}){
  const {w,f,i,toggleWatched,toggleFav,setInterest}=useStore();const up=t.status!=='released';
  const [fx,setFx]=useState(0),[fl,setFl]=useState(0),tm=useRef();
  const fav=big=>{if(!f[t.id]){setFx(k=>k+1);big&&setFl(k=>k+1)}toggleFav(t.id)};
  // single click opens details, double click toggles favorite
  const tap=()=>{if(tm.current){clearTimeout(tm.current);tm.current=null;fav(true)}else tm.current=setTimeout(()=>{tm.current=null;onOpen(t)},250)};
  const tilt=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-7+'deg');e.currentTarget.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*7+'deg')};
  const reset=e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')};
  return <article style={{'--i':Math.min(idx,12)}} className={`card ${f[t.id]?'fav':''} ${i[t.id]==='yes'?'int':''} ${i[t.id]==='no'?'nope':''} ${w[t.id]?'seen':''}`} onMouseMove={tilt} onMouseLeave={reset}>
    <div className="pwrap" onClick={tap}><Poster t={t}/>
      {i[t.id]&&<span className={`tag ${i[t.id]}`}>{i[t.id]==='yes'?'Interested':'Not interested'}</span>}
      {w[t.id]&&<span className="badge">✓ Watched</span>}
      {fl>0&&<span className="flash" key={fl}>♥</span>}
      <button className={`heart ${f[t.id]?'on':''}`} aria-label={f[t.id]?'Remove favorite':'Add favorite'} aria-pressed={!!f[t.id]} onClick={e=>{e.stopPropagation();fav(false)}}>{f[t.id]?'♥':'♡'}
        {fx>0&&f[t.id]&&<span className="burst" key={fx}>{[0,1,2,3,4,5].map(n=><i key={n} style={{'--r':n*60+'deg'}}>♥</i>)}</span>}</button></div>
    <div className="body"><h3 onClick={tap}>{t.title}</h3>
      <p className="meta">{t.year||'TBA'} · {t.isSeries?'Series':t.type==='A'?'Animated film':'Movie'} · {label(t)}</p>
      <p className="desc">{t.desc}</p>
      {t.chars&&<p className="chars"><b>Cast</b> {t.chars}</p>}<p className="plat">▶ {stream(t)}</p>
      {up&&<p className="up">{statusText(t)}</p>}
      <label className={`chk ${up?'dis':''}`}><input type="checkbox" disabled={up} checked={!!w[t.id]} onChange={()=>toggleWatched(t.id)}/><span className="box">✓</span>Watched</label>
      <div className="row"><button className={i[t.id]==='yes'?'on blue':''} onClick={()=>setInterest(t.id,'yes')}>Interested</button>
        <button className={i[t.id]==='no'?'on gold':''} onClick={()=>setInterest(t.id,'no')}>Not interested</button></div>
      {removable&&<button className="rm" onClick={()=>toggleFav(t.id)}>Remove from favorites</button>}</div></article>;
}
