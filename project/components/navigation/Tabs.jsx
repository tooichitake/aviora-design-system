import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Tabs({tabs=[],value,onChange,className,style}){
 const [own,setOwn]=React.useState(tabs[0]);
 const v=value!==undefined?value:own;
 return <div role="tablist" className={cx('av-tabs',className)} style={style}>{tabs.map(t=><button key={t} type="button" role="tab" aria-selected={t===v?'true':'false'} onClick={()=>{setOwn(t);onChange&&onChange(t);}}>{t}</button>)}</div>;
}
