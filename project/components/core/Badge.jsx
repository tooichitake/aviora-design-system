import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Badge({tone='gold',children,className,style}){
 return <span className={cx('av-badge',tone!=='gold'&&'av-badge--'+tone,className)} style={style}>{children}</span>;
}
