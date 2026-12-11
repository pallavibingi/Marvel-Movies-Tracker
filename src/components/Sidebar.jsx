import {NavLink} from 'react-router-dom';import {PHASES} from '../data.js';
const L=({to,children})=><NavLink to={to} end>{children}</NavLink>;
export default function Sidebar({open,close}){
  return <><div className={`veil ${open?'in':''}`} onClick={close}/><nav className={`side ${open?'open':''}`} onClick={e=>e.target.closest('a')&&close()}>
    <div className="logo">Marvel<br/>Multiverse</div>
    <L to="/">Dashboard</L><h4>MCU phases</h4>{PHASES.map(p=><L key={p} to={`/phase/${p}`}>Phase {p}</L>)}
    <h4>Universes</h4><L to="/u/xmen">X-Men Universe</L><L to="/u/spider">Spider-Man Universe</L><L to="/u/deadpool">Deadpool Universe</L>
    <h4>Multiverse preparation</h4><L to="/prep/doomsday">Avengers: Doomsday</L><L to="/prep/secret-wars">Avengers: Secret Wars</L>
    <h4>Collections</h4><L to="/series">Marvel Series</L><L to="/c/television">Marvel Television</L><L to="/c/animation">Marvel Animation</L><L to="/c/special">Special Presentations</L>
    <h4>Library</h4><L to="/progress">Progress</L><L to="/upcoming">Upcoming</L><L to="/favorites">Favorites</L><L to="/watchlist">Watchlist</L></nav></>;
}
