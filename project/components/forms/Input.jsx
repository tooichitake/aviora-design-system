import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
let n=0;
export function Input({label,hint,error,placeholder,value,onChange,type='text',variant='box',multiline=false,rows=5,id,required,name,className,style,...rest}){
 const [auto]=React.useState(()=>'av-in-'+(++n));
 const fid=id||auto;
 const p={id:fid,name,placeholder,value,onChange,required,'aria-invalid':error?'true':undefined,'aria-describedby':(hint||error)?fid+'-d':undefined,className:cx('av-input',variant==='underline'&&'av-input--underline'),...rest};
 const ctl=multiline?<textarea rows={rows} {...p}/>:<input type={type} {...p}/>;
 if(!label&&!hint&&!error) return React.cloneElement(ctl,{style,'aria-label':rest['aria-label']||placeholder,className:cx(p.className,className)});
 return <div className={cx('av-field',className)} style={style}>
  {label&&<label className="av-field__label" htmlFor={fid}>{label}{required&&<span aria-hidden="true"> *</span>}</label>}
  {ctl}
  {(error||hint)&&<span id={fid+'-d'} className={error?'av-field__error':'av-field__hint'}>{error||hint}</span>}
 </div>;
}
