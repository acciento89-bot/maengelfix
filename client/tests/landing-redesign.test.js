import { test, after, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
const clientRoot = fileURLToPath(new URL('../',import.meta.url));
const source = name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
let server;
async function components(){
  assert.ok(existsSync(new URL('../src/PublicMarketing.jsx',import.meta.url)), 'approved B public marketing component is missing');
  server ??= await createServer({root:clientRoot, configFile:false, esbuild:{jsx:'automatic'}, optimizeDeps:{noDiscovery:true,include:[]}, server:{middlewareMode:true,hmr:false,watch:null}, appType:'custom'});
  return await server.ssrLoadModule('/src/PublicMarketing.jsx');
}
const render = (component, props={}) => renderToStaticMarkup(createElement(component,props));
after(async()=>{if(server) await server.close();});
test('approved B hero labels the fictional inspection and uses current store links', async()=>{
  const {MarketingHero}=await components(); const html=render(MarketingHero,{});
  for(const copy of ['Mängel dokumentieren.','Begehungen organisieren.','Beispielansicht','Begehungsprotokoll','maengelfix']) assert.ok(html.includes(copy),copy);
  for(const url of ['https://apps.apple.com/de/app/maengelfix/id6801253878','https://play.google.com/store/apps/details?id=com.kamilunavo.maengelfix','/registrieren','#verwaltung']) assert.ok(html.includes(`href="${url}"`),url);
  assert.doesNotMatch(html,/maengelfix\.de|xn--mngelfix|Coming Soon|COMING SOON/);
});
test('auth-aware navigation keeps registration, sign-in, and existing account route',async()=>{
  const {MarketingHeader,MarketingHero}=await components();
  const guest=render(MarketingHeader,{}); assert.match(guest,/href="\/anmelden"/);assert.match(guest,/href="\/registrieren"/);assert.match(guest,/href="\/en"/);assert.match(guest,/details/);
  const user=render(MarketingHeader,{user:{id:'fixture'}});assert.match(user,/href="\/app"/);assert.doesNotMatch(user,/href="\/registrieren"|href="\/anmelden"/);
  const hero=render(MarketingHero,{user:{id:'fixture'},locale:'en'});assert.match(hero,/href="\/app"/);assert.match(hero,/Example view/);assert.match(hero,/Document defects\./);
});
test('existing legal, pricing and private app routes stay wired and new stylesheet is imported',()=>{
  const app=source('App.jsx');for(const text of ["path === '/support'","path === '/impressum'","path === '/datenschutz'","path === '/nutzungsbedingungen'","path === '/anmelden'","path === '/registrieren/privat'","path === '/registrieren/verwaltung'","path.startsWith('/app')","path.startsWith('/auftrag/')","path.startsWith('/einladung/')","4,99 €","29,99 €","59,99 €","119,99 €",'localStorage.getItem(\'maengelfix_pending_invite\')','id="tarife"','id="ablauf"','id="funktionen"']) assert.ok(app.includes(text),text);
  assert.ok(source('main.jsx').includes("'./public-design-v3.css'"));
  assert.match(source('public-design-v3.css'),/@media\s*\(max-width:/);
  assert.match(source('public-design-v3.css'),/prefers-reduced-motion/);
});

test('real pages preserve legal and plan content, entry links and account form targets under shared chrome', async()=>{
  await components(); const app=await server.ssrLoadModule('/src/App.jsx');
  for(const name of ['Landing','EnglishLanding','LegalPage','Auth']) assert.equal(typeof app[name],'function',`${name} must be independently renderable for regression testing`);
  const html=render(app.Landing,{user:null,navigate:()=>{}});
  for(const text of ['href="/registrieren/privat"','href="/registrieren/verwaltung"','4,99 €','29,99 €','59,99 €','119,99 €','id="tarife"','id="privat"','id="verwaltung"','/maengelanzeige-erstellen','Nutzungsbedingungen','Datenschutz','Google Play']) assert.ok(html.includes(text),text);
  for(const type of ['support','impressum','datenschutz','terms']){const h=render(app.LegalPage,{type,navigate:()=>{}});assert.match(h,/mfV3Header/);assert.match(h,/legalDocument/);assert.match(h,/publicFooter/);assert.doesNotMatch(h,/maengelfix\.de|xn--mngelfix/);}
  const login=render(app.Auth,{mode:'login',navigate:()=>{}}); assert.match(login,/action="\/api\/auth\/login"/);assert.match(login,/name="email"/);assert.match(login,/current-password/);
  const registration=render(app.Auth,{mode:'register',initialAccountType:'management',navigate:()=>{}});assert.match(registration,/action="\/api\/auth\/register"/);assert.match(registration,/name="organizationName"/);
  const en=render(app.EnglishLanding,{user:null,navigate:()=>{}});assert.match(en,/Document defects\./);assert.match(en,/id="tarife"/);assert.match(en,/en\/create-defect-report/);
});

test('public legal pages present only the approved telephone link and Sona privacy with email alternative',async()=>{
  await components(); const app=await server.ssrLoadModule('/src/App.jsx');
  for(const type of ['support','impressum','datenschutz','terms']) {
    const html=render(app.LegalPage,{type,navigate:()=>{}});
    assert.match(html,/\+49 211 97533316/);
    assert.match(html,/mailto:contact@kamilunavo\.com/);
    const phoneLinks=[...html.matchAll(/href="tel:([^"]+)"/g)].map(x=>x[1]);
    assert.ok(phoneLinks.length && phoneLinks.every(x=>x==='+4921197533316'));
    if(type==='datenschutz'){assert.match(html,/sipgate GmbH/);assert.match(html,/wöchentlich/);assert.match(html,/sona\.sipgate\.de\/unterauftragnehmer/);}
  }
});
