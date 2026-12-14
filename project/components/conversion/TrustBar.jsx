import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** Proof near the claim: press, awards, memberships and a guest rating. Use real, sourced items only; logos must be supplied, never drawn. */
export function TrustBar({title,items=[],rating,variant='plain',className,style}){
 return <section className={cx('av-trust',variant==='tinted'&&'av-trust--tinted',className)} style={style} aria-label={title||'Recognition'}>
  {title&&<p className="av-eyebrow av-trust__title">{title}</p>}
  <div className="av-trust__row">
   {items.map((it,i)=><div key={i} className="av-trust__item">{it.logo?<img className="av-trust__logo" src={it.logo} alt={it.label}/>:<span className="av-trust__name">{it.label}</span>}{it.detail&&<span className="av-trust__detail">{it.detail}</span>}</div>)}
   {rating&&<div className="av-trust__item"><div className="av-trust__rating"><span className="av-trust__score">{rating.score}</span><span className="av-trust__stars" aria-hidden="true">★★★★★</span></div><span className="av-trust__detail">{rating.label}</span></div>}
  </div>
 </section>;
}
