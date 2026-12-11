import {useEffect,useState} from 'react';
const KEY=import.meta.env.VITE_TMDB_KEY,C='mmt-tmdb',cache=(()=>{try{return JSON.parse(localStorage.getItem(C))||{}}catch{return{}}})();
// Optional TMDB lookup; the UI works fully without a key (gradient fallback posters).
export function useTmdb(t){
  const [d,setD]=useState(cache[t.id]||null);
  useEffect(()=>{
    if(!KEY||cache[t.id]!==undefined)return;let off=false;
    const kind=t.isSeries?'tv':'movie',y=t.year?(t.isSeries?'&first_air_date_year=':'&year=')+t.year:'';
    fetch(`https://api.themoviedb.org/3/search/${kind}?api_key=${KEY}&query=${encodeURIComponent(t.title.split(' – ')[0].replace(/\*/g,''))}${y}`)
      .then(r=>r.json()).then(j=>{const m=j.results?.[0];const v=m?{poster:m.poster_path,back:m.backdrop_path,overview:m.overview}:false;cache[t.id]=v;
        try{localStorage.setItem(C,JSON.stringify(cache))}catch{} if(!off)setD(v)}).catch(()=>{});
    return()=>{off=true};
  },[t.id]);
  return d||null;
}
export const img=(p,w='w500')=>p?`https://image.tmdb.org/t/p/${w}${p}`:null;
const hue=s=>[...s].reduce((a,c)=>a*31+c.charCodeAt(0)&0xffff,7)%360;
export const fallbackBg=t=>`linear-gradient(160deg,hsl(${hue(t.id)} 45% 22%),#101522 70%)`;
