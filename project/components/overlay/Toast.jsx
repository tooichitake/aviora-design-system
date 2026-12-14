import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
const I={info:'i',success:'✓',warning:'!',danger:'!'};
export function Toast({tone='info',title,children,onClose,closeLabel='Dismiss',className,style}){
 return <div role={tone==='danger'?'alert':'status'} className={cx('av-toast',tone!=='info'&&'av-toast--'+tone,className)} style={style}>
  <span className="av-toast__icon" aria-hidden="true">{I[tone]}</span>
  <div>{title&&<div className="av-toast__title">{title}</div>}{children}</div>
  {onClose?<button type="button" className="av-toast__close" aria-label={closeLabel} onClick={onClose}>×</button>:<span/>}
 </div>;
}
