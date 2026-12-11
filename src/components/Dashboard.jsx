import {DB} from '../data.js';import {useStore} from '../store.jsx';import {Link} from 'react-router-dom';import Card from './Card.jsx';import Ring,{Stat} from './Ring.jsx';import Bar from './Bar.jsx';
export default function Dashboard({onOpen}){
  const {w,f}=useStore();const rel=DB.filter(t=>t.status==='released'),seen=rel.filter(t=>w[t.id]),pct=rel.length?seen.length/rel.length*100:0;
  const recent=DB.filter(t=>w[t.id]).sort((a,b)=>w[b.id]-w[a.id]).slice(0,4);
  const next=DB.filter(t=>t.tags.includes('c')&&t.status==='released'&&!w[t.id]).slice(0,4);
  const up=DB.filter(t=>t.status!=='released'&&t.tags.includes('c')||t.id==='beyond-spider-verse').slice(0,6);
  return <section><h1 className="big">Welcome to the Marvel Multiverse</h1>
    <div className="stats"><div className="panel ringp"><Ring pct={pct}/><span>Overall progress</span></div>
      <Stat l="Total titles" v={DB.length}/><Stat l="Watched" v={seen.length}/><Stat l="Unwatched" v={rel.length-seen.length}/><Stat l="Favorites" v={Object.keys(f).length}/></div>
    <div className="panel"><Bar done={seen.length} total={rel.length} label={`${seen.length} of ${rel.length} released titles watched`}/><Link to="/progress" className="lnk">Phase, series and season progress →</Link></div>
    {recent.length>0&&<><h2 className="band">Recently watched</h2><div className="grid">{recent.map((t,n)=><Card key={t.id} t={t} idx={n} onOpen={onOpen}/>)}</div></>}
    <h2 className="band">Continue watching · next in MCU order</h2>{next.length?<div className="grid">{next.map((t,n)=><Card key={t.id} t={t} idx={n} onOpen={onOpen}/>)}</div>:<p className="empty">You have watched every released MCU title.</p>}
    <h2 className="band">Upcoming Marvel releases <Link to="/upcoming">See all</Link></h2><div className="grid">{up.map((t,n)=><Card key={t.id} t={t} idx={n} onOpen={onOpen}/>)}</div></section>;
}
