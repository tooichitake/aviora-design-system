import React from 'react';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** Square brand button. primary = navy (gold on Night) · secondary/outline = bordered · accent = gold fill · ghost = on photos · link = text + arrow. */
export function Button({variant='primary',size='md',arrow=false,disabled=false,fullWidth=false,onBrand=false,href,type='button',className,children,style,...rest}){
 const cls=cx('av-btn','av-btn--'+variant,'av-btn--'+size,fullWidth&&'av-btn--full',onBrand&&'av-btn--onbrand',className);
 const kids=<>{children}{(arrow||variant==='link')&&<span className="av-btn__arrow" aria-hidden="true">→</span>}</>;
 if(href&&!disabled) return <a className={cls} href={href} style={style} {...rest}>{kids}</a>;
 return <button type={type} className={cls} disabled={disabled} style={style} {...rest}>{kids}</button>;
}
