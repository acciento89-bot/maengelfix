import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
let server;
async function app(){server??=await createServer({root,configFile:false,esbuild:{jsx:'automatic'},optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'}); return server.ssrLoadModule('/src/App.jsx');}
after(async()=>{if(server) await server.close();});
const token='a'.repeat(43), navigate=()=>{};
async function route(path){const {accountRecoveryPage}=await app();assert.equal(typeof accountRecoveryPage,'function','account recovery route dispatcher must exist');const page=accountRecoveryPage(path,navigate,()=>{});return page&&renderToStaticMarkup(page);}
test('login links to the reachable forgot-password route and existing API form',async()=>{const {Auth}=await app();assert.match(renderToStaticMarkup(createElement(Auth,{mode:'login',navigate})),/Passwort vergessen\?/); const html=await route('/passwort-vergessen');assert.match(html,/Passwort vergessen/);assert.match(html,/method="post"/i);assert.match(html,/action="\/api\/auth\/forgot-password"/);assert.match(html,/name="email"/);assert.doesNotMatch(html,/name="password"/);});
test('the actual emailed reset path renders an eight-character new-password form',async()=>{const html=await route(`/passwort-zuruecksetzen/${token}`);assert.match(html,/Neues Passwort/);assert.ok(html.includes(`action="/api/auth/reset-password/${token}"`));assert.match(html,/name="password"/);assert.match(html,/minLength="8"/i);assert.match(html,/autocomplete="new-password"/i);});
test('existing verification links resolve and unrelated paths retain normal routers',async()=>{const html=await route(`/email-bestaetigen/${token}`);assert.match(html,/E-Mail bestätigen/);assert.doesNotMatch(html,/<form/);assert.equal(await route('/app'),null);assert.equal(await route('/registrieren'),null);assert.equal(await route('/anmelden'),null);});
test('App dispatches recovery before the default landing, invalid-token URLs offer safe fallback',async()=>{const src=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');const appSource=src.slice(src.indexOf('export default function App('));assert.match(appSource,/accountRecoveryPage\(path,\s*navigate,/);assert.match(await route('/passwort-zuruecksetzen/invalid'),/Link nicht gefunden|ungültig/i);assert.doesNotMatch(await route('/passwort-zuruecksetzen/invalid'),/<form/);});
