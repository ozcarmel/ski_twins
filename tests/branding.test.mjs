import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {copy} from '../i18n.js';
import {RESORTS} from '../resorts.mjs';
import {INSTAGRAM_URL} from '../social.mjs';
const base='https://ozcarmel.github.io/ski_twins/';
test('Home metadata and static fallback use the family brand and stable canonical',()=>{
 const html=readFileSync('index.html','utf8');
 assert.ok(html.includes('<title>'+copy.he.pageTitle+'</title>'));
 assert.ok(html.includes(copy.he.pageDescription));
 assert.ok(html.includes('rel="canonical" href="'+base+'"'));
 assert.ok(html.includes(copy.he.brand));
 assert.ok(html.includes(copy.he.slogan));
 assert.ok(!/Ski Twins|סקי עם התאומים/i.test(html));
});
test('Every static guide uses the new brand without changing its canonical URL',()=>{
 for(const slug of ['',...RESORTS.map(r=>r.key)])for(const lang of ['he','en']){
  const dir='resorts/'+(slug?slug+'/':'');
  const path=dir+(lang==='en'?'en.html':'index.html');
  const html=readFileSync(path,'utf8');
  assert.ok(html.includes(' | '+copy[lang].brand+'</title>'),path);
  assert.ok(html.includes('property="og:site_name" content="Family Ski Club"'),path);
  assert.ok(html.includes('"name":"Family Ski Club","url":"'+base+'"'),path);
  assert.ok(html.includes('rel="canonical" href="'+base+dir+(lang==='en'?'en.html':'')+'"'),path);
  assert.ok(!/Ski Twins|סקי עם התאומים/i.test(html),path);
 }
});
test('Instagram has no placeholder URL and any future URL must be a direct HTTPS profile',()=>{
 if(INSTAGRAM_URL!==null){
  const url=new URL(INSTAGRAM_URL);
  assert.equal(url.origin,'https://www.instagram.com');
  assert.match(url.pathname,/^\/[a-zA-Z0-9._]+\/$/);
  assert.equal(url.search,'');assert.equal(url.hash,'');
 }
});
