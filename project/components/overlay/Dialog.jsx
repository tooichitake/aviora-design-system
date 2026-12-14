import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Dialog({open=true,title,eyebrow,children,actions,onClose,width=520,closeLabel='Close',className,style}){
 React.useEffect(()=>{if(!open||!onClose)return;const k=e=>{if(e.key==='Escape')onClose();};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k);},[open,onClose]);
 if(!open) return null;
 return <div className="av-scrim" onClick={onClose}>
  <div role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()} className={cx('av-dialog ds-reveal',className)} style={{maxInlineSize:width,...style}}>
   <button type="button" className="av-dialog__close" aria-label={closeLabel} onClick={onClose}>×</button>
   <div className="av-dialog__body">{eyebrow&&<p className="av-eyebrow" style={{marginBlockEnd:10}}>{eyebrow}</p>}{title&&<h2 className="av-dialog__title">{title}</h2>}<div className="av-dialog__text">{children}</div>{actions&&<div className="av-dialog__actions">{actions}</div>}</div>
  </div>
 </div>;
}
