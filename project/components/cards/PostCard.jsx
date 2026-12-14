import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function PostCard({image,title,date,author,comments,eyebrow,href='#',className,style}){
 const meta=[date,author,comments!=null&&comments+' comments'].filter(Boolean).join(' · ');
 return <a href={href} className={cx('av-post',className)} style={style}>
  <div className="av-post__media"><img src={image} alt="" loading="lazy"/></div>
  {eyebrow&&<p className="av-eyebrow">{eyebrow}</p>}
  <h3 className="av-post__title">{title}</h3>
  {meta&&<p className="av-card__meta">{meta}</p>}
 </a>;
}
