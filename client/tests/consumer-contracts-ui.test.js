import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createServer} from 'vite';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
let server;
async function components(){server??=await createServer({root:fileURLToPath(new URL('../',import.meta.url)),configFile:false,esbuild:{jsx:'automatic'},optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'});return server.ssrLoadModule('/src/ConsumerContracts.jsx');}
after(async()=>{if(server)await server.close()});
const render=(C,props)=>renderToStaticMarkup(createElement(C,props));
test('direct public rights links use explicit labels and no login requirement',async()=>{const {ContractLinks}=await components(),html=render(ContractLinks,{});assert.match(html,/href="\/widerruf">Vertrag widerrufen/);assert.match(html,/href="\/kuendigung">Verträge hier kündigen/);});
test('initial declaration forms require name, reply email, and specific contract with store channel',async()=>{const {ConsumerDeclaration}=await components();for(const kind of ['withdrawal','cancellation']){const html=render(ConsumerDeclaration,{kind,Header:()=>null,Footer:()=>null,api:()=>{}});for(const field of ['name','email','contract','channel'])assert.ok(html.includes(`name="${field}"`),field);assert.match(html,/Angaben prüfen/);assert.match(html,/nicht anzumelden/);assert.match(html,/Apple App Store/);assert.match(html,/Google Play/);if(kind==='cancellation'){assert.match(html,/Kündigungsart/);assert.match(html,/name="endDate"/);}}});
test('checkout review displays real contract information before action, no fictional telephone or prechecked consent',async()=>{const {CheckoutAgreement}=await components();const html=render(CheckoutAgreement,{plan:{name:'Privat Pro',scope:'private',monthly:4.99},cycle:'monthly',info:{contact:{name:'Kamilunavo',email:'qa@example.invalid',address:'Düsseldorf',phone:null},webCheckoutReady:false,text:{withdrawal:'Widerrufsrecht',model:'Muster'}},onClose:()=>{},onConfirm:()=>{}});assert.match(html,/4,99/);assert.match(html,/Gesamtpreis inkl. Steuern/);assert.match(html,/Verlängerung \/ Kündigung/);assert.match(html,/Widerrufsbelehrung und Musterformular/);assert.match(html,/Neue Web-Abonnements sind noch nicht verfügbar/);assert.doesNotMatch(html,/checked=""|tel:/);assert.match(html,/disabled=""/);});
test('actual App dispatches new public pages and retains existing portal/store path',()=>{const source=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');for(const code of ["path === '/widerruf'||path==='/kuendigung'","<ContractLinks locale={locale}/>",'<ContractLinks/>','<ContractAdminQueue api={api}/>','<CheckoutAgreement','/api/billing/portal','maengelfix://play-billing'])assert.ok(source.includes(code),code);});
