import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** How a tailor-made trip comes together, numbered 01–0n. row = across the page · column = stacked beside text. */
export function ProcessSteps({steps=[],variant='row',className,style}){
 return <ol className={cx('av-steps','av-steps--'+variant,className)} style={style}>
  {steps.map((s,i)=><li key={i} className="av-steps__item"><span className="av-steps__num" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3 className="av-steps__title">{s.title}</h3>{s.text&&<p className="av-steps__text">{s.text}</p>}{s.meta&&<span className="av-steps__meta">{s.meta}</span>}</li>)}
 </ol>;
}
