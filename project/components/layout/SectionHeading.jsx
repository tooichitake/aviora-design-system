import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** rule = centred with the double gold rule (browsing) · marker = cinnabar bar, start-aligned (editorial, itineraries). */
export function SectionHeading({title,eyebrow,intro,variant='rule',align,inverse=false,level=2,className,style}){
 const a=align||(variant==='rule'?'center':'start');
 const H='h'+level;
 return <div className={cx('av-heading',a==='center'?'av-heading--center':'av-heading--start',level!==2&&'av-heading--l'+level,inverse&&'av-heading--inverse',className)} style={style}>
  {variant==='marker'&&<span className="av-marker" aria-hidden="true"/>}
  {eyebrow&&<p className="av-eyebrow av-heading__eyebrow">{eyebrow}</p>}
  <H className="av-heading__title">{title}</H>
  {variant==='rule'&&<span className={cx('av-rule',a!=='center'&&'av-rule--start')} aria-hidden="true"/>}
  {intro&&<p className="av-heading__intro">{intro}</p>}
 </div>;
}
