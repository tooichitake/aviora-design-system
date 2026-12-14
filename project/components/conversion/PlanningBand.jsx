import React from 'react';
import { Button } from '../core/Button.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** Closing call to action: one primary 'Start planning' and a human phone line. */
export function PlanningBand({eyebrow='Tailor-made',title='Every journey starts with a conversation',text,cta='Start planning',onCta,href,secondary,onSecondary,phone,phoneLabel='Or call us',image,className,style}){
 return <section className={cx('av-plan',image&&'av-plan--image',className)} style={{...(image?{backgroundImage:'url('+image+')'}:null),...style}}>
  <div>{eyebrow&&<p className="av-eyebrow av-plan__eyebrow">{eyebrow}</p>}<h2 className="av-plan__title">{title}</h2>{text&&<p className="av-plan__text">{text}</p>}</div>
  <div className="av-plan__actions">
   <Button variant="accent" size="lg" arrow href={href} onClick={onCta}>{cta}</Button>
   {secondary&&<Button variant="link" onBrand onClick={onSecondary}>{secondary}</Button>}
   {phone&&<span className="av-plan__phone">{phoneLabel} <a href={'tel:'+phone.replace(/[^+0-9]/g,'')}>{phone}</a></span>}
  </div>
 </section>;
}
