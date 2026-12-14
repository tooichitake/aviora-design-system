import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function Checkbox({label,checked,defaultChecked,onChange,type='checkbox',name,value,className,style}){
 const [own,setOwn]=React.useState(!!(checked??defaultChecked));
 const on=checked!==undefined?checked:own;
 return <label className={cx('av-check',className)} style={style}><input type={type} name={name} value={value} checked={on} onChange={e=>{setOwn(e.target.checked);onChange&&onChange(e.target.checked);}}/>{label}</label>;
}
