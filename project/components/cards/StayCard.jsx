import React from 'react';
import { PriceTag } from '../booking/PriceTag.jsx';
import { Badge } from '../core/Badge.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** Listing card for a stay, journey or package. Start-aligned and editorial; the whole card is the link. */
export function StayCard({image,title,price,unit='per night',currency='$',prefix,location,meta,badge,cta='View details',href,onClick,className,style}){
 const Tag=href?'a':'article';
 return <Tag href={href} onClick={onClick} className={cx('av-card',(href||onClick)&&'av-card--link',className)} style={style}>
  <div className="av-card__media"><img src={image} alt="" loading="lazy"/>{badge&&<Badge tone="light" className="av-card__badge">{badge}</Badge>}</div>
  <div className="av-card__body">
   {location&&<p className="av-eyebrow">{location}</p>}
   <h3 className="av-card__title">{title}</h3>
   {meta&&<p className="av-card__meta">{meta}</p>}
  </div>
  <div className="av-card__foot">{price!=null&&<PriceTag amount={price} unit={unit} currency={currency} prefix={prefix} size={24} underline={false}/>}<span className="av-card__cta">{cta}<span className="av-flip" aria-hidden="true">→</span></span></div>
 </Tag>;
}
