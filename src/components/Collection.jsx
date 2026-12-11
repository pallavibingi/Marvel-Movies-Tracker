import {useMemo,useState} from 'react';import {DB} from '../data.js';import {useStore} from '../store.jsx';import Card from './Card.jsx';import Bar from './Bar.jsx';
const FILTERS=[['all','All types'],['movie','Movies'],['series','Series'],['watched','Watched'],['unwatched','Unwatched'],['fav','Favorites'],['yes','Interested'],['no','Not interested'],['upcoming','Upcoming']];
export default function Collection({title,intro,items,keepOrder,onOpen,sections,extra,removable,emptyNode}){
  const {q,setQ,w,f,i}=useStore();const [flt,setFlt]=useState('all');const [sort,setSort]=useState('default');
  const pass=t=>({all:1,movie:!t.isSeries,series:t.isSeries,watched:w[t.id],unwatched:!w[t.id]&&t.status==='released',fav:f[t.id],yes:i[t.id]==='yes',no:i[t.id]==='no',upcoming:t.status!=='released'})[flt];
  const list=useMemo(()=>{
    let l=q.trim()?DB.filter(t=>(t.title+' '+t.uni+' '+t.genre).toLowerCase().includes(q.trim().toLowerCase())):items;
    l=l.filter(pass);const s=[...l];
    if(sort==='old')s.sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1);if(sort==='new')s.sort((a,b)=>(a.date||'9')<(b.date||'9')?1:-1);if(sort==='az')s.sort((a,b)=>a.title.localeCompare(b.title));
    return s;},[q,items,flt,sort,w,f,i]);
  const rel=items.filter(t=>t.status==='released'),done=rel.filter(t=>w[t.id]).length,nothing=!q.trim()&&!items.length&&emptyNode;
  const grouped=sections&&!q.trim()&&sort==='default'&&flt==='all';
  return <section><header className="top"><div className="bar"><input type="search" placeholder="Search every title…" value={q} onChange={e=>setQ(e.target.value)} aria-label="Search"/>
    <select value={flt} onChange={e=>setFlt(e.target.value)} aria-label="Filter">{FILTERS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>
    <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort"><option value="default">{keepOrder?'Curated order':'Release order'}</option><option value="old">Oldest first</option><option value="new">Newest first</option><option value="az">A–Z</option></select></div></header>
    <h1 key={title}>{q.trim()?`Results for “${q}”`:title}</h1>{!q.trim()&&intro&&<p className="intro">{intro}</p>}{!q.trim()&&extra}{!q.trim()&&rel.length>0&&<Bar label={`${done} of ${rel.length} released titles watched`} done={done} total={rel.length}/>}<p className="hint">Click a poster for details · double-click to favorite</p>
    {grouped?sections.map(([n,ids])=><div key={n}><h2 className="band">{n}</h2><div className="grid">{items.filter(t=>ids(t)).map((t,n)=><Card key={t.id} t={t} idx={n} onOpen={onOpen}/>)}</div></div>)
      :nothing?emptyNode:list.length?<div className="grid">{list.map((t,n)=><Card key={t.id} t={t} idx={n} removable={removable} onOpen={onOpen}/>)}</div>:<p className="empty">Nothing matches. Clear the search or choose another filter.</p>}</section>;
}
