import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function DayItem({day,date,weekday,title,children,overnight,transport,first=false,last=false,labels={},className,style}){
 const L={day:'Day',overnight:'Overnight',transport:'Transport',...labels};
 return <article className={cx('av-day',first&&'av-day--first',last&&'av-day--last',className)} style={style}>
  <div className="av-day__when"><div className="av-day__label">{L.day}</div><div className="av-day__num" style={String(day).length>3?{fontSize:24}:undefined}>{day}</div>{date&&<div className="av-day__date">{date}</div>}{weekday&&<div className="av-day__weekday">{weekday}</div>}</div>
  <div className="av-day__rail" aria-hidden="true"><span className="av-day__line"/><span className="av-day__dot"/></div>
  <div className="av-day__main"><h3 className="av-day__title">{title}</h3><div className="av-day__text">{children}</div>
   {(overnight||transport)&&<dl className="av-day__meta">{[[L.overnight,overnight],[L.transport,transport]].filter(x=>x[1]).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
  </div>
 </article>;
}
