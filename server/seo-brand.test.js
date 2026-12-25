import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderSeoHtml} from './seo.js';
const html='<!doctype html><html><head><title>maengelfix</title></head><body></body></html>';
test('server SEO metadata uses canonical maengelfix brand on public and private routes before JS mounts',()=>{
 for(const path of ['/','/en','/maengelanzeige-erstellen','/anmelden','/registrieren','/passwort-vergessen','/passwort-zuruecksetzen/example','/email-bestaetigen/example','/app']){
  const rendered=renderSeoHtml(html,path);assert.doesNotMatch(rendered,/MängelFix/,path);assert.match(rendered,/<title>[^<]*maengelfix/i,path);
  if(path.includes('passwort-')||path.includes('email-bestaetigen/')) assert.match(rendered,/noindex, nofollow, noarchive/);
 }
});
