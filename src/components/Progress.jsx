import {DB,PHASES} from '../data.js';import {useStore} from '../store.jsx';import Ring from './Ring.jsx';import Bar from './Bar.jsx';
const cnt=(l,w)=>{const r=l.filter(t=>t.status==='released');return[r.filter(t=>w[t.id]).length,r.length]};
export default function Progress(){
  const {w,toggleWatched}=useStore();const [d,n]=cnt(DB,w),[md,mn]=cnt(DB.filter(t=>!t.isSeries),w),[sd,sn]=cnt(DB.filter(t=>t.isSeries),w);
  const shows={};DB.filter(t=>/ – Season \d+/.test(t.title)).forEach(t=>(shows[t.title.split(' – ')[0]]??=[]).push(t));
  return <section><h1>Progress</h1>
    <div className="pgrid"><div className="panel ringp"><Ring pct={n?d/n*100:0}/><span>Overall · {d} of {n}</span></div>
      <div className="panel"><h3>Movies</h3><Bar done={md} total={mn} label={`${md} of ${mn} watched`}/><h3>Series</h3><Bar done={sd} total={sn} label={`${sd} of ${sn} watched`}/></div>
      <div className="panel"><h3>By MCU phase</h3>{PHASES.map(p=>{const [a,b]=cnt(DB.filter(t=>t.phase===p),w);return <Bar key={p} done={a} total={b} label={`Phase ${p} · ${a} of ${b}`}/>})}</div></div>
    <h2 className="band">Season-wise tracking</h2>
    {Object.entries(shows).map(([name,ss])=>{const [a,b]=cnt(ss,w);return <div className="panel show" key={name}><h3>{name}</h3><Bar done={a} total={b} label={`${a} of ${b} seasons watched`}/>
      <div className="chips">{ss.map(t=><button key={t.id} disabled={t.status!=='released'} className={`chip ${w[t.id]?'on':''}`} aria-pressed={!!w[t.id]} onClick={()=>toggleWatched(t.id)}>Season {t.title.match(/Season (\d+)/)[1]} {w[t.id]?'✓':''}</button>)}</div></div>})}</section>;
}
