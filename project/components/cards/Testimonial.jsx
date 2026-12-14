import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Testimonial({quote,name,role,avatar,image,className,style}){
 return <figure className={cx('av-quote',image&&'av-quote--media',className)} style={style}>
  {image&&<img className="av-quote__img" src={image} alt=""/>}
  <div>
   <span className="av-quote__mark" aria-hidden="true">“</span>
   <blockquote className="av-quote__text" style={{margin:'20px 0 28px'}}>{quote}</blockquote>
   <figcaption className="av-quote__who">{avatar&&<img className="av-quote__avatar" src={avatar} alt=""/>}<div><div className="av-quote__name">{name}</div>{role&&<div className="av-quote__role">{role}</div>}</div></figcaption>
  </div>
 </figure>;
}
