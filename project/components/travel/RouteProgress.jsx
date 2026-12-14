import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function RouteProgress({stops=[],current=0,onSelect,className,style}){
 const half='calc(100% / '+(stops.length*2)+')';
 return <ol className={cx('av-route',className)} style={{gridTemplateColumns:'repeat('+stops.length+',minmax(0,1fr))',...style}}>
  <span className="av-route__line" aria-hidden="true" style={{insetInlineStart:half,insetInlineEnd:half}}/>
  {stops.map((s,i)=>{const st=i<current?'done':i===current?'current':'up';const inner=<><i className="av-route__dot" aria-hidden="true"/>{s}</>;
   return <li key={s+i} className={cx('av-route__stop',st!=='up'&&'av-route__stop--'+st)} aria-current={st==='current'?'step':undefined}>{onSelect?<button type="button" onClick={()=>onSelect(i)}>{inner}</button>:inner}</li>;})}
 </ol>;
}
