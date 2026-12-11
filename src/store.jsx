import {createContext,useContext,useEffect,useState,useCallback,useRef} from 'react';import {BY} from './data.js';
const K='mmt-v1',Ctx=createContext();
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}};
export function Provider({children}){
  const [s,setS]=useState(()=>({w:{},f:{},i:{},...load()}));const [q,setQ]=useState('');const [toast,setToast]=useState(null);const R=useRef(s);R.current=s;const tm=useRef();
  const say=useCallback(m=>{setToast({m,k:Date.now()});clearTimeout(tm.current);tm.current=setTimeout(()=>setToast(null),1900)},[]);
  useEffect(()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch{}},[s]);
  const flip=(k,id,v=true)=>setS(p=>{const n={...p[k]};n[id]?delete n[id]:n[id]=v;return{...p,[k]:n}});
  const toggleWatched=useCallback((id)=>{say((R.current.w[id]?'Unmarked: ':'Watched: ')+BY[id].title);flip('w',id,Date.now())},[]);
  const toggleFav=useCallback((id)=>{say(R.current.f[id]?'Removed from favorites':'Added to favorites');flip('f',id)},[]);
  const setInterest=useCallback((id,v)=>{say(R.current.i[id]===v?'Selection cleared':v==='yes'?'Added to your watchlist':'Marked not interested');setS(p=>{const n={...p.i};n[id]===v?delete n[id]:n[id]=v;return{...p,i:n}})},[]);
  return <Ctx.Provider value={{...s,q,setQ,toast,toggleWatched,toggleFav,setInterest}}>{children}</Ctx.Provider>;
}
export const useStore=()=>useContext(Ctx);
