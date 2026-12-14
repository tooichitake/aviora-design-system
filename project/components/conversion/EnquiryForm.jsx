import React from 'react';
import { Input } from '../forms/Input.jsx';
import { Select } from '../forms/Select.jsx';
import { Tag } from '../core/Tag.jsx';
import { Checkbox } from '../forms/Checkbox.jsx';
import { Button } from '../core/Button.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
const D={eyebrow:'Start planning',title:'Tell us about your journey',intro:'Share a few details and a China specialist will reply within one working day with ideas, not a sales script.',
 name:'Full name',email:'Email',phone:'Phone or WhatsApp',interests:'What draws you to China?',month:'When would you like to travel?',travellers:'Travellers',budget:'Budget per person',message:'Anything else we should know?',
 consent:'I agree to be contacted about this enquiry.',submit:'Send enquiry',note:'No payment needed. We never share your details.',required:'Please fill this in.',email_bad:'Please enter a valid email.',
 thanks_title:'Thank you — we have your enquiry',thanks:'A specialist will email you within one working day.'};
/** Inquiry-first form: tailor-made trips start with a conversation, not a checkout. */
export function EnquiryForm({labels={},interests=['Rivers & cruises','Ancient cities','Food & tea','Mountains','Wildlife','Family'],months=['Any time','Spring','Summer','Autumn','Winter'],
 travellers=['1','2','3–4','5+'],budgets=['Under $5,000','$5,000–10,000','$10,000–20,000','$20,000+'],phone,variant='plain',onSubmit,className,style}){
 const L={...D,...labels};
 const [v,setV]=React.useState({interests:[]});
 const [err,setErr]=React.useState({});
 const [sent,setSent]=React.useState(false);
 const set=k=>e=>setV({...v,[k]:e&&e.target?e.target.value:e});
 const toggle=t=>setV({...v,interests:v.interests.includes(t)?v.interests.filter(x=>x!==t):[...v.interests,t]});
 const submit=e=>{e.preventDefault();const E={};if(!v.name)E.name=L.required;if(!v.email)E.email=L.required;else if(!/^\S+@\S+\.\S+$/.test(v.email))E.email=L.email_bad;setErr(E);if(Object.keys(E).length)return;setSent(true);onSubmit&&onSubmit(v);};
 const brand=variant==='brand';
 return <form noValidate onSubmit={submit} className={cx('av-enquiry',brand&&'av-enquiry--brand av-onbrand',className)} style={style}>
  <div className="av-enquiry__head">{L.eyebrow&&<p className="av-eyebrow">{L.eyebrow}</p>}<h2 className="av-enquiry__title">{sent?L.thanks_title:L.title}</h2><p className="av-enquiry__intro">{sent?L.thanks:L.intro}</p></div>
  {!sent&&<>
  <div className="av-enquiry__grid">
   <Input label={L.name} required value={v.name||''} onChange={set('name')} error={err.name} autoComplete="name"/>
   <Input label={L.email} type="email" required value={v.email||''} onChange={set('email')} error={err.email} autoComplete="email"/>
   <Input label={L.phone} type="tel" value={v.phone||''} onChange={set('phone')} autoComplete="tel"/>
   <Select label={L.travellers} placeholder="—" options={travellers} value={v.travellers} onChange={set('travellers')}/>
   <fieldset className="av-field av-enquiry__full"><legend className="av-field__label">{L.interests}</legend><div className="av-enquiry__tags">{interests.map(t=><Tag key={t} selected={v.interests.includes(t)} onClick={()=>toggle(t)}>{t}</Tag>)}</div></fieldset>
   <Select label={L.month} placeholder="—" options={months} value={v.month} onChange={set('month')}/>
   <Select label={L.budget} placeholder="—" options={budgets} value={v.budget} onChange={set('budget')}/>
   <Input className="av-enquiry__full" label={L.message} multiline rows={4} value={v.message||''} onChange={set('message')}/>
  </div>
  <Checkbox label={L.consent} checked={!!v.consent} onChange={c=>setV({...v,consent:c})}/>
  <div className="av-enquiry__foot"><span className="av-enquiry__note">{L.note}{phone&&<> · <a href={'tel:'+phone.replace(/[^+0-9]/g,'')}>{phone}</a></>}</span><Button type="submit" variant={brand?'accent':'primary'} size="lg" arrow disabled={!v.consent}>{L.submit}</Button></div>
  </>}
 </form>;
}
