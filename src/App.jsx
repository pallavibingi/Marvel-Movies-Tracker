import {useState,useMemo} from 'react';import {Routes,Route,useParams,useLocation} from 'react-router-dom';
import {DB,BY,byTag,DOOMSDAY,SECRET_WARS,XMEN_CHRONO} from './data.js';import {useStore} from './store.jsx';
import Sidebar from './components/Sidebar.jsx';import Modal from './components/Modal.jsx';import Collection from './components/Collection.jsx';import Dashboard from './components/Dashboard.jsx';import Progress from './components/Progress.jsx';
const ids=a=>a.map(i=>BY[i]);
function Phase({onOpen}){const {n}=useParams();const items=DB.filter(t=>t.phase===+n);return <Collection key={n} title={`MCU Phase ${n}`} intro="Official phase assignment, in release order." items={items} onOpen={onOpen}/>}
function XMen({onOpen}){const [c,setC]=useState(false);const items=c?ids(XMEN_CHRONO):byTag('x');
  return <Collection title="X-Men Universe" keepOrder={c} items={items} onOpen={onOpen} intro={c?'Optional chronological order across alternate timelines.':'All eleven films by release year.'}
    extra={<button className="pill" onClick={()=>setC(!c)}>{c?'Show release order':'Show chronological order'}</button>}/>}
function Spider({onOpen}){const g=n=>t=>t.grp===n;return <Collection title="Spider-Man Universe" items={byTag('s').filter(t=>t.id!=='friendly-spider-man')} onOpen={onOpen}
  sections={[['Tobey Maguire · Sam Raimi trilogy',g('Tobey Maguire')],['Andrew Garfield · The Amazing Spider-Man',g('Andrew Garfield')],['Tom Holland · MCU Spider-Man',g('Tom Holland')],['Animated Spider-Verse',g('Spider-Verse')]]}/>}
function Prep({onOpen}){const {k}=useParams();const d=k==='doomsday';return <Collection key={k} keepOrder title={d?'Avengers: Doomsday Preparation':'Avengers: Secret Wars Preparation'}
  intro="A curated list, not an official requirement for every title." items={ids(d?DOOMSDAY:SECRET_WARS)} onOpen={onOpen}/>}
const Empty=({text})=><div className="empty big"><div>♡</div><p>{text}</p></div>;
const COLL={television:['Marvel Television','Netflix-era Marvel series.','t'],animation:['Marvel Animation','Animated Marvel series.','a'],special:['Special Presentations','Marvel Studios specials.','p']};
function Coll({onOpen}){const {k}=useParams();const [t,d,g]=COLL[k]||COLL.television;return <Collection key={k} title={t} intro={d} items={[...byTag(g)].sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1)} onOpen={onOpen}/>}
export default function App(){
  const [open,setOpen]=useState(false),[sel,setSel]=useState(null);const {w,f,i,toast}=useStore();const {pathname}=useLocation();const ph=(pathname.match(/^\/phase\/(\d)/)||[])[1]||0;
  const o=setSel,P=p=>DB.filter(t=>p(t));
  return <div className="app" data-phase={ph}><button className="burger" aria-label="Menu" onClick={()=>setOpen(true)}>☰</button><div className="stars"/>
    <Sidebar open={open} close={()=>setOpen(false)}/>
    <main key={pathname}><Routes>
      <Route path="/" element={<Dashboard onOpen={o}/>}/><Route path="/phase/:n" element={<Phase onOpen={o}/>}/>
      <Route path="/u/xmen" element={<XMen onOpen={o}/>}/><Route path="/u/spider" element={<Spider onOpen={o}/>}/>
      <Route path="/u/deadpool" element={<Collection title="Deadpool Universe" items={byTag('d')} onOpen={o}/>}/>
      <Route path="/prep/:k" element={<Prep onOpen={o}/>}/>
      <Route path="/series" element={<Collection title="Marvel Series" items={[...byTag('z')].sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1)} onOpen={o}/>}/>
      <Route path="/c/:k" element={<Coll onOpen={o}/>}/><Route path="/progress" element={<Progress/>}/>
      <Route path="/upcoming" element={<Collection title="Upcoming" intro="Titles not yet released or without a confirmed date. These cannot be marked watched." items={P(t=>t.status!=='released')} onOpen={o}/>}/>
      <Route path="/favorites" element={<Collection title="Favorites" removable items={P(t=>f[t.id])} onOpen={o} emptyNode={<Empty text="No favorites yet. Double-click any poster or tap the heart to add one."/>}/>}/>
      <Route path="/watchlist" element={<Collection title="Watchlist" intro="Titles you marked Interested." items={P(t=>i[t.id]==='yes')} onOpen={o} emptyNode={<Empty text="Nothing here yet. Mark titles as Interested to build your watchlist."/>}/>}/>
    </Routes></main>{toast&&<div className="toast" role="status" key={toast.k}>{toast.m}</div>}{sel&&<Modal t={sel} onClose={()=>setSel(null)}/>}</div>;
}
