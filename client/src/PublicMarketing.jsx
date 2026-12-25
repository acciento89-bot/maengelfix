import React from 'react';

const STORE_IOS = 'https://apps.apple.com/de/app/maengelfix/id6801253878';
const STORE_ANDROID = 'https://play.google.com/store/apps/details?id=com.kamilunavo.maengelfix';

const icons = {
  camera: <><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6l2-3h4l2 3"/><circle cx="12" cy="13" r="3"/></>,
  document: <><path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8M8 16h8"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18"/></>,
  file: <><path d="M5 2h9l5 5v15H5zM14 2v5h5"/><path d="m9 15 2 2 4-5"/></>,
  room: <><path d="M5 21V3h14v18M9 21V7h8v14M3 21h18M14 14h1"/></>,
  kitchen: <><path d="M3 12h18v6H3zM6 18v4m12-4v4M3 12V8h5M14 12V6h5v6M11 3h7v3"/></>,
  bath: <><path d="M4 13h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 13V6a3 3 0 0 1 6 0v2M10 8h4M7 21v1m10-1v1"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
};
function MarkIcon({name}){return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>}
function Brand(){return <span className="mfV3Brand"><img src="/maengelfix-mark.svg" alt="" width="42" height="42"/><span>maengelfix</span></span>}

// Navigation still uses existing public/app routes; ordinary modified clicks remain native links.
function sectionClick(event, home, id, navigate) {
  event.currentTarget.closest('details')?.removeAttribute('open');
  if (!navigate || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (window.location.pathname!==home) navigate(home);
  let attempts=0;
  const scroll=()=>{ const el=document.getElementById(id); if(el){el.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});window.history.replaceState({},'',`${home}#${id}`);}else if(++attempts<30)requestAnimationFrame(scroll); };
  requestAnimationFrame(scroll);
}
function routeClick(event,href,navigate){
  event.currentTarget.closest('details')?.removeAttribute('open');
  if(!navigate||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();navigate(href);
}

export function MarketingHeader({user,navigate,locale='de'}){
  const en=locale==='en',home=en?'/en':'/';
  const sectionLinks=[['ablauf',en?'Process':'Ablauf'],['funktionen',en?'Features':'Funktionen'],['privat',en?'Private users':'Privat'],['verwaltung',en?'Property teams':'Hausverwaltungen'],['tarife',en?'Plans':'Tarife']];
  const links=()=> <>{sectionLinks.map(([id,label])=><a key={id} href={`${home}#${id}`} onClick={e=>sectionClick(e,home,id,navigate)}>{label}</a>)}<a className="mfV3Locale" href={en?'/':'/en'} onClick={e=>routeClick(e,en?'/':'/en',navigate)} aria-label={en?'Deutsche Version öffnen':'Open English version'}>{en?'DE':'EN'}</a>{user?<a className="mfV3Button mfV3Primary" href="/app" onClick={e=>routeClick(e,'/app',navigate)}>{en?'Open app':'Zur App'}</a>:<><a className="mfV3Login" href="/anmelden" onClick={e=>routeClick(e,'/anmelden',navigate)}>{en?'Sign in':'Anmelden'}</a><a className="mfV3Button mfV3Primary" href="/registrieren" onClick={e=>routeClick(e,'/registrieren',navigate)}>{en?'Get started':'Jetzt starten'}</a></>}</>;
  return <header className="mfV3Header"><div className="mfV3HeaderInner"><a className="mfV3BrandLink" href={home} onClick={e=>routeClick(e,home,navigate)} aria-label="maengelfix"><Brand/></a><nav className="mfV3DesktopNav" aria-label={en?'Main navigation':'Hauptnavigation'}>{links()}</nav><details className="mfV3MobileMenu"><summary aria-label={en?'Open navigation':'Menü öffnen'}><MarkIcon name="menu"/></summary><nav aria-label={en?'Mobile navigation':'Mobile Navigation'}>{links()}</nav></details></div></header>;
}

// Original illustrative vector interior; a clearly labelled example, never a customer record or real app screenshot.
function Interior(){return <svg className="mfV3Interior" viewBox="0 0 620 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 <defs><linearGradient id="roomLight" x1="0" y1="0" x2="1" y2=".8"><stop offset="0" stopColor="#e5e1d7"/><stop offset="1" stopColor="#b7a99a"/></linearGradient><linearGradient id="roomFloor" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#b6a58e"/><stop offset="1" stopColor="#8a745e"/></linearGradient><linearGradient id="windowLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dce7ea"/><stop offset="1" stopColor="#aebfc2"/></linearGradient></defs>
 <path fill="url(#roomLight)" d="M0 0h620v440H0z"/><path fill="#d5ccbd" d="M0 0h130l95 62v245L0 378z"/><path fill="#efebe1" d="M225 62h395v245H225z"/><path fill="#cfc5b7" d="M0 0h620v62H225z"/><path fill="url(#roomFloor)" d="M0 378l225-71h395v133H0z"/>
 <path stroke="#8a765c" strokeWidth="1" opacity=".55" d="M1 401l233-94m35 0L119 440m192-133L275 440m78-133 59 133m-17-133 134 133m-102-133 193 101M0 420l620-55M0 436l620-48M0 390l620-50" fill="none"/>
 <path fill="#ede8dd" d="M0 371l225-70 395 0v8H225L0 382z"/><path fill="#b7a797" d="M40 118l104 25v171l-104 34z"/><path fill="#e6dfd0" d="M52 133l79 19v153l-79 26z"/><path stroke="#ab9d8e" d="M116 222v15" strokeWidth="4" strokeLinecap="round"/>
 <rect x="440" y="95" width="138" height="179" fill="#b4aa9e"/><rect x="447" y="102" width="124" height="164" fill="#fff"/><rect x="454" y="109" width="110" height="150" fill="url(#windowLight)"/>
 <path d="M454 224l24-27 21 9 23-25 42 17v61H454z" fill="#b3baa8"/><path d="M454 236l27-23 23 16 28-34 32 19v45H454z" fill="#9da691"/><path stroke="#fff" strokeWidth="4" d="M510 106v156M452 184h113"/><path stroke="#b2a89c" strokeWidth="5" d="M439 271h141"/>
 <rect x="453" y="278" width="114" height="32" rx="3" fill="#dedbd2" stroke="#b4a99b"/><path d="M464 283v22m10-22v22m10-22v22m10-22v22m10-22v22m10-22v22m10-22v22m10-22v22m10-22v22m10-22v22" stroke="#bbb7ad"/>
 <path fill="#fff" opacity=".21" d="M455 270 568 270 620 410 308 440 224 393z"/>
 </svg>}
function FindingImage(){return <svg viewBox="0 0 150 100" role="img" aria-label="Illustration eines Risses im Wandputz"><path fill="#dbd4c7" d="M0 0h150v100H0z"/><path fill="#b7ab98" d="m0 0 27 9v74L0 100z"/><path fill="#e7e2d8" d="M27 9h123v74H27z"/><path fill="#a59480" d="M0 100l27-17H150v17z"/><path d="m70 19 9 13-6 8 15 8-7 11 11 6-3 10 13 8" stroke="#786d5f" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function InspectionExample({en}){return <div className="mfV3Inspection" aria-label={en?'Illustrated inspection example':'Illustriertes Beispiel eines Begehungsprotokolls'}><span className="mfV3ExampleLabel">{en?'Example view':'Beispielansicht'}</span><div className="mfV3InspectionBrand"><img src="/maengelfix-mark.svg" width="26" height="26" alt=""/>maengelfix</div><div className="mfV3InspectionTitle"><h2>{en?'Inspection report':'Begehungsprotokoll'}</h2><p>{en?'Apartment – example':'Wohnung – Beispiel'}</p></div><div className="mfV3InspectionGrid"><div className="mfV3Rooms">{[['room',en?'Hall':'Flur'],['kitchen',en?'Kitchen':'Küche'],['bath',en?'Bathroom':'Bad']].map(([icon,label])=><div key={icon}><MarkIcon name={icon}/><span>{label}</span><span className="mfV3Chevron" aria-hidden="true">›</span></div>)}</div><div className="mfV3Finding"><FindingImage/><strong>{en?'Finding':'Feststellung'}</strong><p>{en?'Crack in the wall (hall).':'Riss in der Wand (Flur, rechte Seite).'}</p></div></div><span className="mfV3Pdf"><MarkIcon name="file"/> {en?'PDF report':'PDF-Protokoll'}</span></div>}

export function MarketingHero({user,navigate,locale='de'}){
  const en=locale==='en',home=en?'/en':'/',primary=user?'/app':'/registrieren';
  return <section className="mfV3Hero"><div className="mfV3HeroCopy"><span className="mfV3Kicker">{en?'DEFECT MANAGEMENT & INSPECTIONS':'MÄNGELMANAGEMENT & BEGEHUNG'}</span><h1>{en?<>Document defects.<br/>Organize inspections.</>:<>Mängel dokumentieren.<br/>Begehungen organisieren.</>}</h1><p>{en?'For private cases and professional property management. Keep evidence, deadlines and the complete history together.':'Für private Vorgänge und professionelle Hausverwaltungen. Nachweise, Fristen und den gesamten Verlauf an einem Ort.'}</p><div className="mfV3HeroActions"><a className="mfV3Button mfV3Primary" href={primary} onClick={e=>routeClick(e,primary,navigate)}>{user?(en?'Open app':'Zur App'):(en?'Get started':'Jetzt starten')} <MarkIcon name="arrow"/></a><a className="mfV3Button mfV3Secondary" href="#verwaltung" onClick={e=>sectionClick(e,home,'verwaltung',navigate)}>{en?'Property management':'Hausverwaltungen'}</a></div><div className="mfV3Stores"><span>{en?'Also available for':'Auch verfügbar für'}</span><a href={STORE_IOS} target="_blank" rel="noopener noreferrer" aria-label={en?'Open App Store':'Im App Store öffnen'}><img src="/badges/app-store-de.svg" alt="Laden im App Store" height="35"/></a><a href={STORE_ANDROID} target="_blank" rel="noopener noreferrer" className="mfV3PlayStore" aria-label={en?'Open Google Play':'Bei Google Play öffnen'}>Google Play <span aria-hidden="true">↗</span></a></div></div><div className="mfV3HeroVisual"><Interior/><InspectionExample en={en}/></div></section>;
}

export function WorkflowRail({locale='de'}){const en=locale==='en';const steps=[['camera',en?'Capture':'Erfassen'],['document',en?'Document':'Dokumentieren'],['calendar',en?'Track deadlines':'Fristen verfolgen'],['file',en?'Export PDF':'PDF exportieren']];return <div className="mfV3Rail" aria-label={en?'Workflow overview':'Ablauf im Überblick'}>{steps.map(([icon,label],index)=><div key={icon}><MarkIcon name={icon}/><span>{label}</span>{index!==steps.length-1&&<i aria-hidden="true">›</i>}</div>)}</div>}
