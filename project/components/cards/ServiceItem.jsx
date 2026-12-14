import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function ServiceItem({icon,title,text,variant='disc',className,style}){
 return <div className={cx('av-service',variant==='plain'&&'av-service--plain',className)} style={style}>
  <span className="av-service__icon" aria-hidden="true">{typeof icon==='string'?<img src={icon} alt=""/>:icon}</span>
  <h3 className="av-service__title">{title}</h3>
  {text&&<p className="av-service__text">{text}</p>}
 </div>;
}
