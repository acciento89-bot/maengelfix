import {test} from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const base=process.env.MAENGELFIX_RIGHTS_HTTP_BASE;
const enabled=base==='http://127.0.0.1:3140';
const request=async(path,{method='GET',body,cookie,origin=base,headers={}}={})=>fetch(base+path,{method,headers:{...(body===undefined?{}:{'content-type':'application/json'}),...(method==='GET'?{}:{Origin:origin}),...(cookie?{cookie}:{}),...headers},body:body===undefined?undefined:JSON.stringify(body),redirect:'manual'});
test('compiled rights routes reachable without login; same-origin durable intake, duplicate guard, protected queue and verified cancellation', {skip:!enabled},async()=>{
 for(const path of ['/','/en','/widerruf','/kuendigung','/en/withdrawal','/en/cancellation','/anmelden','/datenschutz']){const r=await request(path);assert.equal(r.status,200,path);const html=await r.text();assert.match(html,/assets\/index-[\w-]+\.js/,path);}
 const html=await (await request('/widerruf')).text();const asset=html.match(/src="(\/assets\/index-[\w-]+\.js)"/)[1];const js=await (await request(asset)).text();for(const t of ['Vertrag widerrufen','Verträge hier kündigen','Cancel contracts here','/api/contracts/declaration','/api/admin/contract-requests','/en/withdrawal'])assert.ok(js.includes(t),t);
 const info=await (await request('/api/contracts/info')).json();assert.ok(info.text.withdrawal);assert.ok(info.contact.phone);assert.equal(info.mailReady,false);assert.equal('webCheckoutReady' in info,false);
 const body={requestId:crypto.randomUUID(),kind:'withdrawal',name:'Synthetic Rights',email:'rights-http-'+crypto.randomUUID()+'@example.invalid',contract:'Synthetic WEB receipt A',channel:'web',confirm:true,locale:'de'};
 assert.equal((await request('/api/contracts/declaration',{method:'POST',body,origin:'https://unrelated.invalid'})).status,403);
 assert.equal((await request('/api/contracts/declaration',{method:'POST',body,headers:{'Sec-Fetch-Site':'cross-site'}})).status,403);
 const initial=await request('/api/contracts/declaration',{method:'POST',body});assert.equal(initial.status,200);assert.equal(initial.headers.get('cache-control'),'no-store');const receipt=await initial.json();assert.match(receipt.text,/Synthetic WEB receipt A/);assert.match(receipt.text,/Eingang \(Datum\/Uhrzeit UTC\)/);
 assert.deepEqual(await (await request('/api/contracts/declaration',{method:'POST',body})).json(),receipt);assert.equal((await request('/api/contracts/declaration',{method:'POST',body:{...body,contract:'different'}})).status,409);
 assert.equal((await request('/api/admin/contract-requests')).status,401);
 async function register(email){let response=await request('/api/auth/register',{method:'POST',body:{name:'Synthetic fixture',email,password:'fixture-only-123',accountType:'private'}});if(response.status===409)response=await request('/api/auth/login',{method:'POST',body:{email,password:'fixture-only-123'}});assert.ok([200,201].includes(response.status));return response.headers.getSetCookie()[0].split(';')[0];}
 const ordinary=await register('ordinary-rights@example.invalid');assert.equal((await request('/api/admin/contract-requests',{cookie:ordinary})).status,403);
 const admin=await register('admin-rights@example.invalid');const q=await request('/api/admin/contract-requests',{cookie:admin});assert.equal(q.status,200);assert.equal(q.headers.get('cache-control'),'no-store');assert.ok((await q.json()).requests.some(x=>x.id===receipt.id));
 assert.equal((await request('/api/admin/contract-requests/'+receipt.id+'/processed',{method:'POST',cookie:admin,body:{}})).status,409);
 const cancel={...body,requestId:crypto.randomUUID(),kind:'cancellation',email:'cancel-rights-'+crypto.randomUUID()+'@example.invalid',locale:'en',cancellationType:'ordinary',endDate:''};const result=await (await request('/api/contracts/declaration',{method:'POST',body:cancel})).json();assert.match(result.text,/earliest possible date/);
 const finalize='/api/admin/contract-requests/'+result.id+'/finalize';assert.equal((await request(finalize,{method:'POST',cookie:ordinary,body:{}})).status,403);assert.equal((await request(finalize,{method:'POST',cookie:admin,body:{}})).status,400);
 const verified={effectiveEndDate:'2027-01-31',verificationSource:'contract_record',evidenceReference:'FIXTURE-ONLY',identityVerified:true,contractVerified:true,recipientVerified:true};assert.equal((await request(finalize,{method:'POST',cookie:admin,body:verified})).status,200);assert.equal((await request('/api/admin/contract-requests/'+result.id+'/processed',{method:'POST',cookie:admin,body:{}})).status,409);
 assert.equal((await request('/api/billing/portal',{method:'POST',body:{}})).status,401); // existing auth still protects billing; no provider call
});
