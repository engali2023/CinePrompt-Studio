'use client';
import {useState} from 'react';
import Link from 'next/link';
import {frames} from '../../lib/frames';
export default function Atlas(){
 const [q,setQ]=useState('');const [open,setOpen]=useState('');
 const list=frames.filter(f=>(f.name+' '+f.id+' '+f.description).toLowerCase().includes(q.toLowerCase()));
 return <main className="atlas"><header><div className="brand"><div className="logo">CF</div><div><b>CINEPROMPT · COMPOSITION ATLAS</b><small>VISUAL LANGUAGE REFERENCE</small></div></div><Link href="/">← Studio</Link></header><div className="atlasHero"><div className="eyebrow">COMPOSITION FRAME LIBRARY</div><h1>Composition Frames Atlas</h1><p>Browse visual framing and blocking concepts to guide shot design. Use each frame as a creative starting point—not a rigid rule.</p><input className="textinput" placeholder="Search frames by name or ID…" value={q} onChange={e=>setQ(e.target.value)}/><p className="subtle">{list.length} frames indexed</p></div><div className="frameGrid">{list.map(f=><article className="atlasCard" key={f.id}><div className="cardTop"><span>{f.id}</span><button onClick={()=>setOpen(open===f.id?'':f.id)}>{open===f.id?'−':'+'}</button></div><h3>{f.name}</h3><p>{f.description}</p>{open===f.id&&<div className="expanded"><h4>Camera / blocking guidance</h4><p>{f.camera}</p><h4>Prompt direction</h4><p>{f.prompt}</p><h4>When to use</h4><p>{f.use}</p><h4>Avoid</h4><p>{f.avoid}</p><h4>Motion design</h4><p>{f.motion}</p></div>}</article>)}</div></main>
}