import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** Destinations or journeys in an asymmetric 4-column grid. size: l = 2×2 · w = 2×1 · t = 1×2 · s = 1×1. A tile with no image becomes a navy text tile. */
export function BentoGrid({items=[],className,style}){
 return <div className={cx('av-bento',className)} style={style}>
  {items.map((it,i)=>{const T=it.href?'a':'div';return <T key={i} href={it.href} className={cx('av-bento__tile',it.size&&it.size!=='s'&&'av-bento__tile--'+it.size,!it.image&&'av-bento__tile--text')}>
   {it.image&&<img src={it.image} alt="" loading="lazy"/>}
   <div className="av-bento__cap">{it.eyebrow&&<span className="av-bento__eyebrow">{it.eyebrow}</span>}<h3 className="av-bento__title">{it.title}</h3>{it.meta&&<span className="av-bento__meta">{it.meta}</span>}</div>
  </T>;})}
 </div>;
}
