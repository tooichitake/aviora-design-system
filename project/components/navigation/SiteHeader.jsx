import React from 'react';
import { Button } from '../core/Button.jsx';
const cx=(...a)=>a.filter(Boolean).join(' ');
/** light = paper bar · navy = brand bar · glass = navy blur over a hero photo. The brand is set in type; there is no drawn logo. */
export function SiteHeader({brand='AVIORA',tagline,links=[],active,onNavigate,phone,cta='Start planning',onCta,languages,lang,onLanguage,variant='light',className,style}){
 return <header className={cx('av-header',variant!=='light'&&'av-header--'+variant,className)} style={style}>
  <div className="av-header__in">
   <a className="av-wordmark" onClick={()=>onNavigate&&onNavigate(links[0])}><span className="av-wordmark__name">{brand}</span>{tagline&&<span className="av-wordmark__tag">{tagline}</span>}</a>
   <nav className="av-nav" aria-label="Main">{links.map(l=><a key={l} aria-current={l===active?'page':undefined} onClick={()=>onNavigate&&onNavigate(l)}>{l}</a>)}</nav>
   <div className="av-header__tools" style={links.length?undefined:{marginInlineStart:'auto'}}>
    {languages&&<div className="av-langs" role="group" aria-label="Language">{languages.map(L=><button key={L.code} type="button" lang={L.code} aria-pressed={L.code===lang?'true':'false'} onClick={()=>onLanguage&&onLanguage(L.code)}><span>{L.label}</span></button>)}</div>}
    {phone&&<a className="av-header__phone" href={'tel:'+phone.replace(/[^+0-9]/g,'')}>{phone}</a>}
    {cta&&<Button variant={variant==='light'?'primary':'accent'} size="sm" onClick={onCta}>{cta}</Button>}
   </div>
  </div>
 </header>;
}
