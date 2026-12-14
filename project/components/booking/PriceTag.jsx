import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function PriceTag({amount,unit='per night',prefix,currency='$',underline=true,inverse=false,size=30,className,style}){
 return <span className={cx('av-price',underline&&'av-price--underline',inverse&&'av-price--inverse',className)} style={style}>
  {prefix&&<span className="av-price__pre">{prefix}</span>}
  <span className="av-price__amt" style={{fontSize:size}}>{currency}{amount}</span>
  {unit&&<span className="av-price__unit">{unit}</span>}
 </span>;
}
