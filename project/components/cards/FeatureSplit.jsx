import React from 'react';
import { PriceTag } from '../booking/PriceTag.jsx';
import { Button } from '../core/Button.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function FeatureSplit({image,eyebrow,title,price,unit='/ night',currency='$',details=[],cta,onCta,href,reverse=false,className,style}){
 return <section className={cx('av-split',reverse&&'av-split--reverse',className)} style={style}>
  <div className="av-split__panel">
   <span className="av-marker" aria-hidden="true"/>
   {eyebrow&&<p className="av-eyebrow av-split__eyebrow">{eyebrow}</p>}
   <h2 className="av-split__title">{title}</h2>
   {price&&<div style={{marginBlockStart:22}}><PriceTag prefix="From" amount={price} unit={unit} currency={currency} inverse underline={false}/></div>}
   {details.length>0&&<dl className="av-split__details">{details.map((d,i)=><div key={i} className="av-split__row"><dt>{d.label}</dt><dd>{d.value}</dd></div>)}</dl>}
   {cta&&<div style={{marginBlockStart:32}}><Button variant="accent" arrow href={href} onClick={onCta}>{cta}</Button></div>}
  </div>
  <div className="av-split__media" role="img" aria-label="" style={{backgroundImage:'url('+image+')'}}/>
 </section>;
}
