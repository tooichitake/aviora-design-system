import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** tone navy = brand panel (default) · gold/paper = tinted band with gold numerals. */
export function StatBand({stats=[],tone='navy',className,style}){
 return <section className={cx('av-stats',tone!=='navy'&&'av-stats--paper',className)} style={{gridTemplateColumns:'repeat('+Math.max(1,stats.length)+',minmax(0,1fr))',...style}}>
  {stats.map((s,i)=><div key={i} className="av-stats__item"><span className="av-stats__value">{s.value}</span><span className="av-stats__label">{s.label}</span></div>)}
 </section>;
}
