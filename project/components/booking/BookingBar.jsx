import React from 'react';
import { Select } from '../forms/Select.jsx';
import { Button } from '../core/Button.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
export function BookingBar({fields=['Destination','Travel month','Travellers'],options={},cta='Start planning',onSearch,floating=true,className,style}){
 const [v,setV]=React.useState({});
 return <form className={cx('av-booking',floating&&'av-booking--floating',className)} style={style} onSubmit={e=>{e.preventDefault();onSearch&&onSearch(v);}}>
  <div className="av-booking__row" style={{gridTemplateColumns:'repeat('+fields.length+',minmax(0,1fr)) auto'}}>
   {fields.map(f=><Select key={f} label={f} placeholder={'Any'} value={v[f]} onChange={x=>setV({...v,[f]:x})} options={options[f]||['1','2','3','4']}/>)}
   <Button type="submit" variant="accent" arrow>{cta}</Button>
  </div>
 </form>;
}
