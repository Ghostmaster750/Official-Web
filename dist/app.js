'use strict';
(() => {
const {products,industries,groups,contact,brands,ranges}=window.SJ;
const $=(q,root=document)=>root.querySelector(q);
const all=(q,root=document)=>Array.from(root.querySelectorAll(q));
const on=(q,e,fn)=>all(q).forEach(x=>x.addEventListener(e,fn));
const find=id=>products.find(p=>p.id===id);
const path=p=>'/products/'+p.id+'.html';
const url=new URL(location.href);
const param=k=>url.searchParams.get(k)||'';
function setParams(fields){
 Object.entries(fields).forEach(([k,v])=>v?url.searchParams.set(k,v):url.searchParams.delete(k));
 history.replaceState(null,'',url);
}
const mark=(items,test)=>items.forEach(b=>b.setAttribute('aria-pressed',String(test(b))));
const norm=s=>s.toLowerCase().replace(/[μµ]/g,'u').replace(/mfd/g,'uf').replace(/metallized/g,'metallised').replace(/aluminum/g,'aluminium').replace(/[^a-z0-9.]/g,'');
const haystack=new Map(products.map(p=>[p.id,norm([p.title,p.source,p.summary,groups[p.family][0],p.keywords,...p.variants,...p.tags.map(k=>industries[k][0])].join(' '))]));
function ratingOptions(p,q){
 const units=Array.from(q.toLowerCase().matchAll(/(\d+(?:\.\d+)?)\s*(µf|μf|uf|mfd|v\s*dc|v\s*ac|v|mm|pin)\b/g),m=>norm(m[1]+m[2]));
 if(!units.length||!p.variants.length||p.family==='lighting')return null;
 return p.variants.filter(v=>units.every(u=>new RegExp('(^|[^0-9.])'+u.replace('.','\\.')).test(norm(v))));
}
function selection(p,q){
 if(p.id==='dc-link')return '';
 const options=ratingOptions(p,q);
 return options?.length===1?options[0]:'';
}
const range=k=>ranges.find(r=>r.key===k);
const nameFor=(p,k)=>p.makers.includes(k)?range(k).name:p.source;
const imageFor=(p,k)=>p.makers.includes(k)&&p.images[k]||p.img;
function linkFor(p,q,k=''){
 if(p.id==='dc-link'&&hasRating(q))return requestLink(q);
 const v=selection(p,q);
 const fields=new URLSearchParams();
 if(p.makers.includes(k))fields.set('brand',k);
 if(v&&p.variants.length>1&&(p.makers.length===1||k==='aprica'))fields.set('variant',v);
 return path(p)+(fields.size?'?'+fields:'');
}
function matches(p,q){
 const h=haystack.get(p.id);
 const options=ratingOptions(p,q);
 if(options&&!options.length&&p.id!=='film')return false;
 return q.trim().split(/[\s,/]+/).map(norm).every(t=>!t||h.includes(t)||(t.length>3&&t.endsWith('s')&&h.includes(t.slice(0,-1))));
}
function ranked(q){
 const key=norm(q);
 return products.filter(p=>matches(p,q)).sort((a,b)=>Number(norm(b.title).includes(key))-Number(norm(a.title).includes(key)));
}
const nav=$('#nav'), burger=$('.hamburger');
function closeDrops(except){
 all('[data-menu]').forEach(b=>{if(b===except)return; b.setAttribute('aria-expanded','false'); $('#'+b.dataset.menu).hidden=true});
}
function closeNav(){closeDrops(); nav.classList.remove('mobileopen'); burger.setAttribute('aria-expanded','false')}
on('.hamburger','click',()=>{burger.setAttribute('aria-expanded',String(nav.classList.toggle('mobileopen'))); closeDrops()});
on('[data-menu]','click',e=>{
 const b=e.currentTarget, panel=$('#'+b.dataset.menu);
 closeDrops(b); b.setAttribute('aria-expanded',String(panel.hidden)); panel.hidden=!panel.hidden;
});
document.addEventListener('click',e=>{if(e.target.closest('nav a')||!e.target.closest('nav,.hamburger'))closeNav()});
document.addEventListener('focusin',e=>{if(!e.target.closest('nav,.hamburger'))closeNav()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if($('nav [aria-expanded=true]'))$('nav [aria-expanded=true]').focus();closeNav()}
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select')&&!$('dialog[open]')){e.preventDefault();openSearch()}
});
on('dialog','click',e=>{
 const r=e.currentTarget.getBoundingClientRect();
 if(e.target.closest('[data-close]')||(e.target===e.currentTarget&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)))e.currentTarget.close();
});
const brandAliases=brands.flatMap(b=>[b.name,b.company,b.logo,...(b.aliases||[])].map(label=>({b,label:label.toLowerCase()}))).sort((a,b)=>b.label.length-a.label.length);
function splitQuery(q){
 const term=q.trim().toLowerCase();
 if(term.length<2)return {rest:q};
 for(const {b,label} of brandAliases){
  const start=term.indexOf(label),end=start+label.length;
  if(start===-1||/[a-z0-9]/.test(term[start-1]||'')||/[a-z]/.test(term[end]||''))continue;
  if(label==='kohm'&&/\d\s*$/.test(term.slice(0,start)))continue;
  return {b,rest:(q.trim().slice(0,start)+' '+q.trim().slice(end)).trim()};
 }
 const b=brands.find(m=>[m.name,m.logo,...(m.aliases||[])].some(v=>norm(v).startsWith(norm(q))&&norm(q).length>=3));
 return b?{b,rest:''}:{rest:q};
}
const identifyBrand=q=>splitQuery(q).b;
const brandLine=b=>b.authorised?'Authorised dealership · Full catalogue':'International sourcing';
function brandMatches(q){
 const {b,rest}=splitQuery(q);
 return ranked(rest).filter(p=>!b||p.makers.includes(b.logo));
}
const hasRating=q=>/\d\s*(?:[uµμ]f|mfd|nf|kv|v\b|vdc)/i.test(q);
const dcQuery=q=>/dc[-\s]*link|mkp[-\s]*l/i.test(q)||hasRating(q)&&!/v\s*ac|x[12]\b|\bac\b|fan|ceramic|electrolytic|polyester|mlcc|disc|motor|lamp|light|resistor|supercap/i.test(q);
function requestLink(q){
 return '/products/dc-link.html?requirement='+encodeURIComponent(q.trim().slice(0,200));
}
// Never choose a rating the buyer did not specify. Keep ambiguous input intact.
function dcFields(input){
 const query=input.trim().slice(0,200);
 const result={cap:'',volt:'',more:query};
 const value=String.raw`(?:\d+(?:\.\d+)?|\.\d+)`;
 const range=unit=>new RegExp(`(^|[\\s,/;:])(${value}(?:\\s*(?:${unit})?\\s*(?:[-–—]|to)\\s*${value})?)\\s*(${unit})(?=$|[\\s,/;:])`,'gi');
 const cap=range('[µμu]f|mfd|nf'),volt=range('k?v(?:\\s*dc)?');
 if(/\d,\d|v\s*ac\b/i.test(query)||[...query.matchAll(cap)].length>1||[...query.matchAll(volt)].length>1)return result;
 let rest=query.replace(cap,(_,sep,n,u)=>{result.cap=n+(/^n/i.test(u)?' nF':' µF');return ' '})
  .replace(volt,(_,sep,n,u)=>{result.volt=n+(/^k/i.test(u)?' kV DC':' V DC');return ' '})
  .replace(/\b(?:aprica|dc[-\s]*link|capacitors?|mkp-?l)\b/gi,' ').replace(/^[\s,/;:]+|[\s,/;:]+$/g,'').replace(/\s+/g,' ');
 result.more=rest;
 return result;
}
if($('#catalogue')){
 const q=$('#filterq'),ind=$('#industry'),source=$('#source'),cards=all('.product');
 let cat=Object.hasOwn(groups,param('category'))?param('category'):'all';
 q.value=param('q');ind.value=param('industry');source.value=param('brand')||ranges.find(r=>r.name===param('source'))?.key||'';
 if(!ind.value)ind.value='';if(!source.value)source.value='';
 function filter(){
  let count=0;
  const {b,rest}=splitQuery(q.value);
  if(b&&source.value&&source.value!==b.logo)source.value='';
  const k=b?.logo||source.value, r=range(k);
  const inRange=p=>(!k||p.makers.includes(k))&&(!ind.value||p.tags.includes(ind.value));
  if(!products.some(p=>inRange(p)&&p.family===cat))cat='all';
  for(const item of all('[data-filter]'))item.hidden=item.dataset.filter!=='all'&&!products.some(p=>p.family===item.dataset.filter&&inRange(p));
  const help=$('#catalogue-help'),dc=(!k||k==='aprica')&&dcQuery(q.value);
  const head=$('#catalogue-brand');
  head.hidden=!r;
  if(r&&head.dataset.active!==k){
   head.dataset.active=k;
   head.innerHTML=r.logo==='aprica'?'<span class="aprica-mark"><img src="/assets/marks/aprica.webp" alt="Aprica"></span>':`<img class="range-logo" src="/assets/marks/${r.logo}.webp" alt="${r.name}">`;
  }
  $('#catalogue h1').textContent=r?.name||'Product catalogue';
  $('#all-note').hidden=!!r;$('#range-note').hidden=!r;
  if(r)$('#range-note').textContent=k==='aprica'?'DC-link and other film capacitors, resistors and IC sockets.':k==='lighting'?'LED fixtures for industrial, commercial and outdoor installations.':r.authorised?'Authorised dealership · '+r.company+' · Full catalogue available on request.':'Imported components · '+r.company;
  help.hidden=!(b||dc);help.replaceChildren();
  if(b){
   const action=document.createElement('button');
   action.className='textbtn';action.textContent='Enquire about '+b.name;
   action.dataset.brand=brands.indexOf(b);
   action.onclick=()=>{openQuote(action);if(rest)addNotes('Part or reference: '+rest)};
   help.append(action);
  }else if(dc){
   const l=document.createElement('a');l.href=requestLink(q.value);
   l.innerHTML='<span>Aprica Components · DC-link capacitor enquiry<small>Specify the capacitance, voltage or application.</small></span>';help.append(l);
  }
  cards.forEach(c=>{
   const p=find(c.dataset.id);
   c.hidden=!(matches(p,rest)&&(cat==='all'||cat===p.family)&&inRange(p));
   if(!c.hidden){
    count++;
    const photo=imageFor(p,k);
    $('a.to-product',c).href=linkFor(p,rest,k);
    $('.pack img',c).src='/assets/'+photo+'.webp';
    all('[data-supplier]',c).forEach(link=>link.hidden=!!k&&link.dataset.supplier!==k);
    $('.card-spec',c).textContent=p.makers.length===1||k==='aprica'?selection(p,rest):'';
    $('[data-add]',c).dataset.selected=k;
   }
  });
  $('#results').textContent=dc&&!count?'Custom specification':count+' product '+(count===1?'family':'families');
  $('.empty').hidden=!!count||!!b||dc;mark(all('[data-filter]'),x=>x.dataset.filter===cat);
  setParams({q:q.value,category:cat==='all'?'':cat,industry:ind.value,brand:source.value,source:''});
 }
 on('[data-filter]','click',e=>{cat=e.currentTarget.dataset.filter;filter()});
 on('#filterq','input',filter);
 on('#industry,#source','change',e=>{
  if(e.target===source){cat='all';q.value=splitQuery(q.value).rest}
  if(ind.value&&source.value&&!products.some(p=>p.makers.includes(source.value)&&p.tags.includes(ind.value))){
   if(e.target===ind)source.value='';else ind.value='';
  }
  filter();
 });
 on('#reset','click',()=>{cat='all';q.value=ind.value=source.value='';filter()});
 on('[data-view]','click',e=>{mark(all('[data-view]'),b=>b===e.currentTarget);$('.grid').classList.toggle('listview',e.currentTarget.dataset.view==='list')});
 filter();
}
if($('#fixtures')){
 on('[data-filter]','click',e=>{
  const f=e.currentTarget.dataset.filter;mark(all('[data-filter]'),b=>b===e.currentTarget);
  all('.product').forEach(el=>el.hidden=f!=='all'&&!find(el.dataset.id).variants.includes(f));
 });
}
if($('.appswitch')){
 const page=!!$('.apppage');
 function selectApp(k){
  const [name,img,copy]=industries[k];
  mark(all('[data-app]'),b=>b.dataset.app===k);
  $('.appinfo img').src='/assets/'+img+'.webp'; $('.appinfo h3').textContent=name; $('.appinfo p').textContent=copy;
  $('.appinfo a').textContent=k==='projects'?'View lighting':page?'Filter catalogue':'View components';
  $('.appinfo a').href=k==='projects'?'/lighting.html':'/products.html?industry='+k;
  if(page){$('#apptitle').textContent=name==='projects'?'Lighting fixtures':'Products for '+(/^(?:EV|LED)/.test(name)?name:name[0].toLowerCase()+name.slice(1));all('.product').forEach(el=>el.hidden=!find(el.dataset.id).tags.includes(k));setParams({industry:k})}
 }
 on('[data-app]','click',e=>selectApp(e.currentTarget.dataset.app));
 if(page)selectApp(Object.hasOwn(industries,param('industry'))?param('industry'):'solar');
}
let lastDC='';
if($('#requestdc')){
 const drawing=$('#drawing');
 function displayModel(i){
  const m=window.SJ.dcSizes[i];
  mark(all('[data-model]'),b=>Number(b.dataset.model)===i);
  const scale=Math.min(6.1,292/m.l,212/m.h,95/m.b);
  const w=m.l*scale,h=m.h*scale,d=m.b*scale,px=m.p*scale,py=(m.rows||0)*scale;
  const dim=(x1,x2,y,val)=>`<path d="M${x1} ${y-6}v12m0 -6H${x2}m0 -6v12"/><text x="${(x1+x2)/2}" y="${y-8}">${val}</text>`;
  const x=212-w/2,top=252-h,left=212-px/2,cy=375;
  const pins=[-1,1].map(sign=>`<path class="wire" d="M${212+px/2*sign} 252v27"/>`).join('');
  const pads=[-1,1].flatMap(s=>(py?[-1,1]:[0]).map(t=>`<circle cx="${212+px/2*s}" cy="${cy+py/2*t}" r="${3*m.d+1.2}" fill="#efb54d"/>`)).join('');
  drawing.innerHTML=`<svg role="img" aria-label="${m.uf} microfarad case, ${m.l} by ${m.b} by ${m.h} mm, ${py?4:2} leads, ${m.p} mm pitch${py?' by '+m.rows+' mm':''}" viewBox="0 0 450 482">
    <g stroke="currentColor" stroke-width="1.3" fill="none">
    <rect class="case" x="${x}" y="${top}" width="${w}" height="${h}" rx="3"/>
    ${pins}${dim(x,x+w,top-12,m.l)}
    <g transform="translate(${x+w+29},252) rotate(-90)">${dim(0,h,0,m.h)}</g>
    <text x="212" y="${252-h/2-7}" class="nom">${m.uf} µF</text><text x="212" y="${252-h/2+20}">${m.v} V DC</text>
    <rect class="case" x="${x}" y="${cy-d/2}" width="${w}" height="${d}" rx="2"/>
    ${pads}${dim(left,left+px,cy-d/2-11,m.p)}
    <g transform="translate(${x+w+29},${cy+d/2}) rotate(-90)">${dim(0,d,0,m.b)}</g>
    ${py?`<g transform="translate(${x-13},${cy+py/2}) rotate(-90)">${dim(0,py,0,m.rows)}</g>`:''}
    <text x="212" y="${cy+6}">Ø ${m.d.toFixed(1)}</text>
    <text x="225" y="461">Front &amp; base · nominal mm</text></g></svg>`;
 }
 const data=$('#requestdc'), f=data.elements;
 let model=1;
 const pick=i=>{
  model=i;displayModel(i);
  const m=window.SJ.dcSizes[i];
  const values=[['Body (L × W × H)',m.l+' × '+m.b+' × '+m.h+' mm'],['Leads',m.rows?'4 leads':'2 leads'],['Lead pitch',m.p+(m.rows?' × '+m.rows:'')+' mm'],['Lead diameter',m.d.toFixed(1)+' mm'],['Capacitance tolerance','±10%'],['Operating temperature','−40 to +85 °C']];
  $('.specdata').innerHTML=values.map(([k,v])=>`<div class="row"><span>${k}</span><b>${v}</b></div>`).join('');
 };
 on('[data-model]','click',e=>pick(+e.currentTarget.dataset.model));
 const fill=(uf,v)=>{f.cap.value=uf+' µF';f.volt.value=v+' V DC'};
 on('[data-use-model]','click',()=>{
  const m=window.SJ.dcSizes[model];fill(m.uf,m.v);f.cap.focus({preventScroll:true});data.scrollIntoView({block:'center'});
 });
 const rating=param('variant')||param('requirement');
 const which=window.SJ.dcSizes.findIndex(m=>norm(rating)===norm(m.uf+'uf'+m.v+'vdc'));
 pick(which===-1?1:which);
 if(which!==-1){const m=window.SJ.dcSizes[which];fill(m.uf,m.v)}
 else if(rating){
  const prefills=dcFields(rating);
  f.cap.value=prefills.cap;f.volt.value=prefills.volt;f.more.value=prefills.more;
 }
 data.addEventListener('submit',e=>{
  e.preventDefault();
  const lines=[['Capacitance',f.cap],['DC voltage',f.volt],['Application',f.use],['Quantity',f.qty],['Details',f.more]].filter(([,el])=>el.value.trim()).map(([k,el])=>k+': '+el.value.trim());
  const sheet=e.submitter?.name==='sheet';
  const notes=form.elements.notes;
  const draft=['Aprica Components — DC-link capacitor',...lines].join('\n');
  if(lastDC&&notes.value.includes(lastDC))notes.value=notes.value.replace(lastDC,()=>draft);else addNotes(draft);
  lastDC=draft;
  form.elements.kind.selectedIndex=sheet?1:5;
  openQuote();
 });
}

let lightingNotes='';
if($('#calcf')){
 const form=$('#calcf'),money=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2});
 function calculate(){
  const r=$('#energy');lightingNotes='';
  if(!form.checkValidity()){r.textContent='Check the highlighted fields. Use positive values, up to 24 hours a day and 365 days a year.'; $('[data-calc]').disabled=true;return}
  $('[data-calc]').disabled=false;
  const {n,days,w,neww,hours,tariff}=Object.fromEntries(new FormData(form));
  const factor=n*days*hours*tariff/1000,before=w*factor,after=neww*factor,delta=before-after;
  const label=delta<0?'Estimated annual increase':delta>0?'Estimated annual savings':'Annual cost difference';
  r.innerHTML=`<div class="row">Current annual cost <b>${money(before)}</b></div><div class="row">Proposed annual cost <b>${money(after)}</b></div><h3>${label}</h3><strong>${money(Math.abs(delta))}</strong>`;
  lightingNotes=`Lighting project: ${n} fixtures, ${w} W existing and ${neww} W proposed. ${hours} hours/day, ${days} days/year, ₹${tariff}/kWh. ${label}: ${money(Math.abs(delta))}.`;
 }
 form.addEventListener('input',calculate);form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('reset',()=>setTimeout(calculate));calculate();
}
const search=$('#searchbox'),qbox=$('#globalq'),quote=$('#quote'),form=$('#qform'),basket=$('#basket'),status=$('#qstatus');
const draftKey='sj.enquiry.draft';
function rememberDraft(){
 const {kind,person,company,notes}=form.elements;
 try{
  if(person.value||company.value||notes.value)sessionStorage.setItem(draftKey,JSON.stringify([kind.selectedIndex,person.value,company.value,notes.value]));
  else sessionStorage.removeItem(draftKey);
 }catch{}
}
function restoreDraft(){
 const {kind,person,company,notes}=form.elements;
 try{
  const draft=JSON.parse(sessionStorage.getItem(draftKey)||'null');
  if(!draft){form.reset();return}
  if(!Array.isArray(draft)||draft.length!==4||!draft.slice(1).every(v=>typeof v==='string'))return;
  kind.selectedIndex=Number(draft[0])||0;
  person.value=draft[1];company.value=draft[2];notes.value=draft[3];
 }catch{}
}
restoreDraft();
window.addEventListener('pagehide',rememberDraft);
window.addEventListener('pageshow',e=>{if(e.persisted)restoreDraft()});
let choose=false;
function searchResults(){
 const term=qbox.value.trim(), b=identifyBrand(term);
 const ps=term?brandMatches(term):choose?products:['dc-link','fan','x2','carbon','high-bay'].map(find);
 const limit=choose?products.length:6;
 const result=$('#suggest'),a=$('#allresults');
 result.replaceChildren();
 const hint=document.createElement('p');
 if(b){
  const row=document.createElement(choose?'button':'a');
  row.className='suggestion brandmatch';
  row.innerHTML=`<img src="/assets/marks/${b.logo}.webp" alt=""><div>${b.name}<small>${brandLine(b)}</small></div>`;
  if(choose)row.onclick=()=>{search.close();openQuoteFromSearch(b.name,term)};else row.href='/products.html?brand='+b.logo;
  result.append(row);
  hint.textContent=ps.length?'Products by '+b.name:'Other series · Manufacturer enquiry';
 }else{
  hint.textContent=term?(ps.length?'Matching products':'No exact match in the online catalogue.'):choose?'All products':'Featured products';
 }
 result.append(hint);
 for(const p of ps.slice(0,limit)){
  const link=document.createElement(choose?'button':'a');link.className='suggestion';
  const photo=imageFor(p,b?.logo);
  link.innerHTML=`<img src="/assets/${photo}.webp" alt=""><div>${p.title}<small>${nameFor(p,b?.logo)}</small></div>`;
  if(choose)link.addEventListener('click',()=>{
   if(p.id==='dc-link'&&hasRating(term))addNotes('Aprica Components — DC-link capacitor — '+term);
   else add(p.id,selection(p,term),false,b?.logo);
   renderBag();search.close();clearStatus()
  });else link.href=linkFor(p,term,b?.logo);
  result.append(link);
 }
 result.scrollTop=0;
 a.hidden=choose&&!term;
 a.onclick=null;
 if(b||!ps.length){
  const direct=!b&&dcQuery(term)&&!choose;
  a.textContent=b?'Enquire about '+b.name:direct?'Aprica Components · DC-link capacitor enquiry':'Enquire about this part';
  a.href=direct?requestLink(term):'/contact.html';
  if(!direct)a.onclick=e=>{
   e.preventDefault();search.close();
   const message=b?'Preferred brand: '+b.name+(splitQuery(term).rest?'\nPart or reference: '+splitQuery(term).rest:''):'Part or specification: '+term;
   if(!quote.open)openQuote();
   addNotes(message);clearStatus();form.elements.notes.focus();
  };
 }else{
  a.textContent=term?'View matching products':'View all products';
  a.href='/products.html'+(term?'?q='+encodeURIComponent(term):'');
 }
}
function addNotes(extra){
 const notes=form.elements.notes;
 if(extra&&!notes.value.split('\n\n').includes(extra))notes.value=[notes.value,extra].filter(Boolean).join('\n\n');
}
function openQuoteFromSearch(brand,term){
 const {rest}=splitQuery(term);
 addNotes('Preferred brand: '+brand+(rest?'\nPart or reference: '+rest:''));
 clearStatus();form.elements.notes.focus();
}

function openSearch(isChoice=false){
 choose=isChoice;$('#searchtitle').textContent=choose?'Add a product':'Search products';qbox.value='';searchResults();
 search.showModal();qbox.focus();
}
on('[data-search]','click',()=>openSearch());on('[data-choose]','click',()=>openSearch(true));
qbox.addEventListener('input',searchResults);
qbox.addEventListener('keydown',e=>{
 if(e.key==='Enter'){
  e.preventDefault();
  const entries=all('.suggestion',search);
  if(identifyBrand(qbox.value)&&entries.length>1){if(splitQuery(qbox.value).rest)entries[1].click();else entries[0].click()}
  else (choose&&entries.length?entries[0]:$('#allresults'))?.click()
 }
 if(e.key==='ArrowDown'){e.preventDefault();$('.suggestion')?.focus()}
});
const key='sj.enquiry.v1';
let bag=[];
function read(){
 try{
  const value=JSON.parse(localStorage.getItem(key)||'[]');
  if(Array.isArray(value))bag=value.filter(i=>i&&find(i.id)&&(!i.variant||find(i.id).variants.includes(i.variant))&&/^[0-9]{0,9}$/.test(i.qty)).map(i=>{
   const p=find(i.id);
   return {id:p.id,qty:i.qty,variant:i.variant||'',maker:p.makers.length===1?p.makers[0]:p.makers.includes(i.maker)?i.maker:''}
  });
 }catch{}
}
function sync(persist=true){
 if(persist)try{localStorage.setItem(key,JSON.stringify(bag))}catch{}
 all('[data-count]').forEach(el=>{el.textContent=bag.length;el.hidden=!bag.length});
}
read();sync(false);
window.addEventListener('pageshow',()=>{read();sync(false)});
window.addEventListener('storage',e=>{if(e.key===key){read();sync(false);if(quote.open)renderBag()}});
let timeout;
const toast=$('.toast');
function add(id,variant='',announce=true,brand=''){
 const part=find(id);
 if(!part)return;
 const maker=part.makers.length===1?part.makers[0]:part.makers.includes(brand)?brand:'';
 if(part.makers.length>1&&maker!=='aprica')variant='';
 if(!variant&&part.family!=='lighting'&&part.variants.length===1&&(part.makers.length===1||maker==='aprica'))variant=part.variants[0];
 if(variant&&!bag.some(i=>i.id===id&&i.maker===maker&&i.variant===variant)){const generic=bag.find(i=>i.id===id&&i.maker===maker&&!i.variant);if(generic)generic.variant=variant}
 const exists=bag.find(i=>i.id===id&&i.maker===maker&&i.variant===variant);
 if(!exists)bag.push({id,variant,maker,qty:''});
 sync();clearStatus();
 if(announce){
  toast.innerHTML=(exists?'Already in your enquiry':'Added to your enquiry')+'<button type="button">View enquiry</button>';
  $('button',toast).onclick=()=>openQuote();toast.hidden=false;
  clearTimeout(timeout);timeout=setTimeout(()=>toast.hidden=true,4300);
 }
}
const choice=$('#maker-choice');
if(choice){
 const p=find($('[data-current]').dataset.current);
 const change=()=>{
  const k=choice.value,photo=imageFor(p,k);
  $('.detail .mainpack img').src='/assets/'+photo+'.webp';
  all('.detail [data-maker],.detail [data-supplier]').forEach(el=>el.classList.toggle('selected-maker',(el.dataset.maker||el.dataset.supplier)===k));
  if($('#examples')){$('#examples').hidden=k!=='aprica';if(k!=='aprica'&&$('#variant'))$('#variant').value=''}
 };
 choice.value=p.makers.includes(param('brand'))?param('brand'):'';
 choice.addEventListener('change',()=>{change();setParams({brand:choice.value,variant:$('#variant')?.value})});change();
}
if($('#variant')&&param('variant')&&!$('#examples').hidden){
 const picker=$('#variant');
 if(Array.from(picker.options).some(o=>o.value===param('variant'))){
  picker.value=param('variant');picker.dispatchEvent(new Event('change'));
 }
}
const variant=()=>$('#variant')?.value||'';
on('[data-add]','click',e=>{
 const id=e.currentTarget.dataset.add,q=$('#filterq')?.value||'';
 if(id==='dc-link'){
  location.href=hasRating(q)?requestLink(q):path(find(id));
  return;
 }
 add(id,e.currentTarget.closest('.detail')?variant():selection(find(id),q),true,e.currentTarget.closest('.detail')?choice?.value:e.currentTarget.dataset.selected);
});
function renderBag(){
 basket.replaceChildren();
 bag.forEach((item,i)=>{
  const p=find(item.id),row=document.createElement('div');row.className='basketrow';
  const photo=imageFor(p,item.maker);
  const picker=p.makers.length>1?`<select aria-label="Brand for ${p.title}"><option value="">Any listed brand</option>${p.makers.map(k=>`<option value="${k}" ${item.maker===k?'selected':''}>${range(k).name}</option>`).join('')}</select>`:'';
  row.innerHTML=`<img alt="" src="/assets/${photo}.webp"><b>${p.title}<small>${item.variant?item.variant+' · ':''}${nameFor(p,item.maker)}</small>${picker}</b><input type="number" step="1" min="1" max="999999999" inputmode="numeric" placeholder="Qty" aria-label="Quantity of ${p.title}"><button type="button" class="plain" aria-label="Remove ${p.title}">${trashIcon}</button>`;
  if(picker)$('select',row).onchange=e=>{
   item.maker=e.target.value;if(item.maker!=='aprica')item.variant='';
   sync();renderBag();clearStatus();all('.basketrow',basket)[i].querySelector('select').focus();
  };
  const inp=$('input',row);inp.value=item.qty;
  inp.oninput=()=>{item.qty=inp.value;sync()};
  $('button',row).onclick=()=>{bag.splice(i,1);sync();renderBag();clearStatus();($('button',basket)||$('[data-choose]')).focus()};
  basket.append(row);
 });
}
const trashIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>';
function clearStatus(){status.textContent='';$('#qcopy').hidden=true;form.elements.notes.setCustomValidity('')}
function openQuote(btn){
 toast.hidden=true;clearStatus();const data=btn?.dataset||{},f=form.elements;
 if(data.product)add(data.product,variant(),false,choice?.value);
 if(data.type!==undefined||data.brand!==undefined||data.product||data.query!==undefined)f.kind.selectedIndex=Number(data.type||0);
 if(data.brand!==undefined){
  const brand='Preferred brand: '+brands[Number(data.brand)].name;
  if(/^Preferred brand: .*$/m.test(f.notes.value))f.notes.value=f.notes.value.replace(/^Preferred brand: .*$/m,brand);
  else addNotes(brand);
 }else if(data.calc!==undefined)addNotes(lightingNotes);
 else if(data.query!==undefined){
  if($('#source').value)addNotes('Preferred brand: '+range($('#source').value).name);
  if($('#filterq').value.trim())addNotes('Part or specification: '+$('#filterq').value.trim());
 }
 renderBag();quote.showModal();quote.scrollTop=0;
}
on('[data-quote]','click',e=>{
 const dc=$('#requestdc');
 if(dc&&e.currentTarget.closest('header,footer')&&Array.from(dc.querySelectorAll('input,textarea')).some(el=>el.value.trim())){dc.requestSubmit();return}
 openQuote(e.currentTarget);
});
form.addEventListener('input',clearStatus);
function reveal(msg,text){
 const area=$('#qcopy');area.value=text;area.hidden=false;status.textContent=msg;area.focus();area.select();area.scrollIntoView({block:'nearest'});
}
async function send(mode){
 const {kind,person,company,notes}=form.elements;
 if(!bag.length&&!notes.value.trim())notes.setCustomValidity('Choose a product or enter a short description of your requirement.');
 if(!form.reportValidity())return;
 const subject=kind.value+(company.value.trim()?' — '+company.value.trim():'');
 const lines=bag.map((i,n)=>`${n+1}. ${find(i.id).title} — ${i.maker?nameFor(find(i.id),i.maker):'Any of '+find(i.id).makers.map(k=>range(k).name).join(', ')}${i.variant?' — '+i.variant:''}${i.qty?' · Qty '+i.qty:''}`);
 const requests=['Please send me a quotation and the expected lead time.','Could you share the relevant datasheet?','Could you confirm whether samples are available?','Please review the following lighting requirements.','Please review the enquiry below.','Please advise on suitable models for the following specification.'];
 const text=['Dear SJ IMPEX team,',requests[kind.selectedIndex],lines.join('\n'),notes.value.trim(),[person.value.trim(),company.value.trim()].filter(Boolean).join(', ')].filter(Boolean).join('\n\n');
 const body=encodeURIComponent(text);
 if(mode==='copy'){
  try{await navigator.clipboard.writeText(text);status.textContent='Enquiry copied. Paste it into your email or message.'}catch{reveal('Select and copy your enquiry below.',text)}
  return;
 }
 const target=mode==='wa'?'https://wa.me/'+contact.dial.slice(1)+'?text='+body:'mailto:'+contact.email+'?subject='+encodeURIComponent(subject)+'&body='+body;
 if(target.length>1950){reveal('This enquiry is long. Copy it below, then paste it into an email to '+contact.email+'.',text);return}
 status.textContent='If the draft doesn’t open, copy your enquiry and email it to '+contact.email+'.';
 if(mode==='wa')window.open(target,'_blank','noopener,noreferrer');else location.href=target;
}
form.addEventListener('submit',e=>{e.preventDefault();send('email')});
on('[data-wa]','click',()=>send('wa'));on('[data-copy]','click',()=>send('copy'));
})();
