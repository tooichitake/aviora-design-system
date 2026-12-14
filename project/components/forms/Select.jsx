import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
let n=0;
export function Select({label,placeholder,options=[],value,onChange,dense=false,id,required,name,className,style}){
 const [auto]=React.useState(()=>'av-sel-'+(++n));
 const [own,setOwn]=React.useState('');
 const v=value!==undefined?value:own;
 const fid=id||auto;
 const sel=<select id={fid} name={name} required={required} value={v||''} aria-label={label?undefined:placeholder}
   onChange={e=>{setOwn(e.target.value);onChange&&onChange(e.target.value);}}
   className={cx('av-select',dense&&'av-select--dense',!v&&'av-select--placeholder')}>
   {placeholder&&<option value="" disabled>{placeholder}</option>}
   {options.map(o=>{const ov=typeof o==='string'?o:o.value;const ol=typeof o==='string'?o:o.label;return <option key={ov} value={ov}>{ol}</option>;})}
  </select>;
 if(!label) return React.cloneElement(sel,{style,className:cx(sel.props.className,className)});
 return <div className={cx('av-field',className)} style={style}><label className="av-field__label" htmlFor={fid}>{label}</label>{sel}</div>;
}
