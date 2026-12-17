import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { products, families, industries, contact } from './catalogue.mjs';

const html = fs.readdirSync('dist',{recursive:true}).filter(file=>file.endsWith('.html'));
const file = name => fs.readFileSync('dist/'+name,'utf8');
assert.equal(new Set(products.map(p=>p.id)).size,products.length);
for (const p of products) {
  assert(families[p.family] && p.tags.every(k => industries[k]), p.id);
  assert(html.includes('products/'+p.id+'.html'),p.title);
  assert(fs.existsSync('dist/assets/'+p.img+'.webp'),p.img);
}
for (const [,pic] of Object.values(industries)) assert(fs.existsSync('dist/assets/'+pic+'.webp'),pic);
let count = 0;
for (const path of html){
 const src=file(path);
 assert(src.includes('<title>')&&src.includes('name="viewport"')&&src.includes(contact.email),path);
 const ids=Array.from(src.matchAll(/\sid="([^"]+)"/g),v=>v[1]);
 assert.equal(ids.length,new Set(ids).size,'Duplicate element ID on '+path);
 for (const m of src.matchAll(/(?:href|src)="([^"]+)"/g)){
   const u = new URL(m[1],'https://site.test/'+path);
   if(u.host!=='site.test') continue;
   const dest = u.pathname==='/'?'index.html':u.pathname.slice(1);
   assert(fs.existsSync('dist/'+dest),'Missing '+dest+' in '+path);
   if(u.hash) assert(file(dest).includes('id="'+u.hash.slice(1)+'"'),'Missing '+m[1]);
   count++;
 }
}
for (const m of file('style.css').matchAll(/url\(['"]?\/(assets\/[^)"']+)/g))assert(fs.existsSync('dist/'+m[1]),m[1]);
new vm.Script(file('app.js'));
const ctx={window:{}};
vm.runInNewContext(file('index-data.js'),ctx);
assert.equal(ctx.window.SJ.products.length,products.length);
assert.equal(ctx.window.SJ.dcSizes.length,3);
const js=file('app.js');
const search=js.slice(js.indexOf('const norm='),js.indexOf('const nav='));
const searchCtx={URLSearchParams,...ctx.window.SJ,path:p=>p.id};
const helpers=js.slice(js.indexOf('const brandAliases='),js.indexOf("if($('#catalogue'))"));
vm.runInNewContext(search+helpers+';this.brandFor=identifyBrand;this.dcQuery=dcQuery;',searchCtx);
for(const [q,id] of [['20uf 800v','dc-link'],['12 µF','dc-link'],['75mfd 700vdc','dc-link'],['fan regulator','fan'],['16 mm','potentiometer'],['high bay','high-bay'],['chip capacitors','chip']]){
 assert(searchCtx.ranked(q).some(p=>p.id===id),'Missing result for '+q);
}
const brands=ctx.window.SJ.brands;
const dealers=brands.filter(b=>b.authorised);
assert.equal(dealers.length,7);
assert.equal(brands.length,10);
assert.equal(new Set(brands.map(b=>b.logo)).size,brands.length);
for(const [i,b] of brands.entries()){
 const src='/assets/marks/'+b.logo+'.webp';
 const data=fs.readFileSync('dist'+src);
 assert.equal(data.toString('ascii',8,12),'WEBP');
 assert(data.length>500);
 assert(file('brands.html').includes('src="'+src+'"'));
 assert(file('brands.html').includes('data-brand="'+i+'"'));
 assert.equal(file('index.html').includes('src="'+src+'"'),b.authorised);
 for(const name of [b.name,b.company,...(b.aliases||[])])assert.equal(searchCtx.brandFor(name)?.name,b.name,name);
}
assert(file('brands.html').includes('full product range'));
assert(!searchCtx.brandFor('DC-link'));
assert.equal(searchCtx.brandFor('GPEL part enquiry').name,'GPEL');
assert(file('index.html').includes('href="/about.html"'));
for(const item of ['Sachin Mehta has 36 years of experience in electronic component distribution.', 'Valiant Electrosales','/assets/reel.webp','Business divisions'])assert(file('about.html').includes(item));
for(const path of ['about.html','index.html','products.html','lighting.html','brands.html',...products.filter(p=>p.source.startsWith('Aprica')).map(p=>'products/'+p.id+'.html')]){
 assert(file(path).includes('/assets/marks/aprica.webp'),path);
}
const dc=file('products/dc-link.html');
assert(dc.indexOf('id="requestdc"')>0 && dc.indexOf('id="requestdc"')<dc.indexOf('Example case sizes'));
for(const field of ['cap','volt','use','qty','more'])assert(dc.includes('name="'+field+'"'));
assert(!searchCtx.ranked('75 µF 800 V').some(p=>p.id==='dc-link'));
for(const [q,cap,volt,more] of [
 ['120 µF 1100 VDC','120 µF','1100 V DC',''],
 ['DC Link 100uF 1100V','100 µF','1100 V DC',''],
 ['75mfd 700vdc','75 µF','700 V DC',''],
 ['55–80 µF / 1.1 kV','55–80 µF','1.1 kV DC',''],
 ['DC-link 85 μF solar inverter','85 µF','','solar inverter'],
 ['12 µF','12 µF','',''],
 ['950 V DC','','950 V DC',''],
 ['75 µF 800V','75 µF','800 V DC',''],
 ['DC link capacitor 60 uF or 100 uF','','','DC link capacitor 60 uF or 100 uF']
]){
 assert(searchCtx.dcQuery(q),q);
 const parsed=searchCtx.dcFields(q);
 assert.equal(parsed.cap,cap,q);assert.equal(parsed.volt,volt,q);assert.equal(parsed.more,more,q);
 const dest=new URL(searchCtx.linkFor(products.find(p=>p.id==='dc-link'),q),'https://site.test/');
 assert.equal(dest.searchParams.get('requirement'),q);
 assert(!dest.searchParams.has('variant'));
}
for(const q of ['0.33uf 440VAC','X2 1uF','24V lighting','Fan regulator 2.5uF','electrolytic 22uF'])assert(!searchCtx.dcQuery(q),q);
for(const path of html){
 const src=file(path);
 assert(!src.includes('[object Object]')&&!src.includes('undefined'),path);
 const hero=src.match(/property="og:image" content="https:\/\/[^/]+(\/[^"]+)"/);
 assert(hero&&fs.existsSync('dist'+hero[1]),path);
}
console.log('Checked '+html.length+' pages, '+count+' local references, all brand logos and enquiry routes, product data and DC-link search cases.');


// Product/brand cross-reference from the authorised dealer and imports sheet.
const ledger={
 keltron:['electrolytic','supercapacitor'],
 desai:['polyester','x2'],
 elcon:['potentiometer','preset'],
 gpel:['ceramic','mlcc','chip'],
 kusum:['carbon','metal','wire','fusible'],
 thakor:['carbon','metal','wire','fusible','surge'],
 jimcap:['fan','motor-start','motor-run','metallised-film'],
 hkr:['smd-resistor'],
 hottech:['diode','bridge','tvs'],
 jackcon:['electrolytic'],
 aprica:['fan','dc-link','polyester','film','x2','x1','ac-film','carbon','wire','socket','right-angle-ic-sockets'],
 lighting:['street','flood','high-bay','panel','mood','downlight','spot','stadium','flameproof','clean-room','underwater','architectural']
};
for(const [k,ids] of Object.entries(ledger)){
 assert.deepEqual(products.filter(p=>p.makers.includes(k)).map(p=>p.id).sort(),ids.slice().sort(),k);
 const b=brands.find(b=>b.logo===k);
 if(b){
  assert(file('brands.html').includes('/products.html?brand='+k),k);
  assert.deepEqual(Array.from(searchCtx.brandMatches(b.name),p=>p.id).sort(),ids.slice().sort(),k);
 }
}
const catalogue=file('products.html');
for(const p of products){
 const body=file('products/'+p.id+'.html');
 const card=catalogue.split('data-id="'+p.id+'"')[1].split('</article>')[0];
 for(const src of Object.values(p.images))assert(fs.existsSync('dist/assets/'+src+'.webp'),src);
 for(const k of p.makers){
  const b=ctx.window.SJ.ranges.find(b=>b.key===k);
  assert(b&&ledger[k].includes(p.id));
  assert(card.includes('href="/products.html?brand='+k+'">'+b.name+'</a>'),p.id+k);
  assert(body.includes('data-maker="'+k+'" href="/products.html?brand='+k+'"'),p.id+k);
  assert(searchCtx.linkFor(p,'',k).includes('brand='+k),p.id+k);
 }
}
for(const [term,id] of [['Jackcon electrolytic','electrolytic'],['DEC x2','x2'],['Elcon preset','preset'],['GPEL disc','ceramic'],['GPEL MLCC','mlcc'],['GPEL MLCC','chip'],['KOhm wire','wire'],['Thakor surge','surge'],['Keltron super','supercapacitor'],['Jimcap run','motor-run'],['HKR 0805','smd-resistor'],['Hottech bridge','bridge']]){
 assert(searchCtx.brandMatches(term).some(p=>p.id===id),term);
}
for(const f of [...html,'index-data.js','app.js'])assert(!/Distributed components|what can we help you source|from Mumbai’s electronics market to your production line|tell us what|send us your|built on trust/i.test(file(f)),f);
console.log('Verified '+Object.values(ledger).flat().length+' product and brand combinations.');


const sockets = products.filter(p=>p.family==='connectors');
assert.deepEqual(sockets.map(p=>p.title),['Round-pin IC sockets','Right-angle IC sockets']);
for (const term of ['right-angle IC sockets','90 degree socket','aprica right angle','rightangle'])
 assert(searchCtx.ranked(term).some(p=>p.id==='right-angle-ic-sockets'),term);
assert.deepEqual(products.find(p=>p.id==='dc-link').makers,['aprica']);
assert(dc.includes('href="/products.html?brand=aprica">Aprica Components</a> / <a href="/products.html?brand=aprica&amp;category=capacitors">Capacitors</a>'));
for(const page of html){
 const htmlText=file(page);
 const apricaMenu=htmlText.split('id="apnav"')[1].split('</div>')[0];
 assert(apricaMenu.includes('brand=aprica') && !apricaMenu.includes('dc-link'));
 assert(!/Partner\b|Leadership\b|family-owned|Mehta family|his son|father and son|team\.webp/i.test(htmlText),page);
}
for(const path of [...html,'index-data.js','sitemap.xml','app.js']){
 assert(!/pin headers?|berg strips?|burg strips?|sockets &(?:amp;)? headers|products\/headers\.html|pdf-/i.test(file(path)),path);
}
for (const g of Object.values(families)) assert(fs.existsSync('dist/assets/'+g[1]+'.webp'),g[1]);
assert(!fs.readdirSync('dist/assets').some(f=>f.startsWith('pdf-')));
assert.equal(new Set(products.map(p=>p.img)).size,products.length);
assert(!file('index.html').includes('Sachin Mehta'));
console.log('Verified unique category images, Aprica navigation, IC socket types and company copy.');
