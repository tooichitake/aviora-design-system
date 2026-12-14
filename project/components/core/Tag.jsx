import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Tag({children,selected=false,onClick,className,style}){
 return <button type="button" aria-pressed={selected?'true':'false'} onClick={onClick} className={cx('av-tag',className)} style={style}>{children}</button>;
}
