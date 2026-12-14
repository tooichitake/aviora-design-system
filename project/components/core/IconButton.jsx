import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function IconButton({icon='▶',label,variant='gold',size=72,onClick,className,style}){
 return <button type="button" aria-label={label} title={label} onClick={onClick} className={cx('av-iconbtn',variant!=='gold'&&'av-iconbtn--'+variant,className)} style={{inlineSize:size,blockSize:size,fontSize:Math.max(14,size*.26),...style}}><span aria-hidden="true" style={{marginInlineStart:icon==='▶'?size*.05:0}}>{icon}</span></button>;
}
