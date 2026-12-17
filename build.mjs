import {mkdirSync, writeFileSync} from 'node:fs';
import {contact, families as groups, industries, products, brands, ranges} from './catalogue.mjs';
const dir='dist', url='https://www.sjimpexllp.com';
mkdirSync(dir+'/products',{recursive:true});
const write=(file,content)=>writeFileSync(dir+'/'+file,content);
const entries=Object.entries, keys=Object.keys;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const paths={
 search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16.2 16.2 5 5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',back:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H4a1 1 0 0 0-1 1v11h2"/>',
 phone:'<path d="M5 3h3l2 5-2.6 2.4a14 14 0 0 0 6.2 6.2L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 doc:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4"/>',
 chat:'<path d="M4 17a9.5 9.5 0 1 1 3 3l-5 2z"/><path d="M8 10h8M8 14h5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',specs:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><circle cx="12" cy="12" r="3"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>'
};
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
const img=(src,alt='',cls='')=>`<img class="${cls}" src="/assets/${src}.webp" loading="lazy" alt="${esc(alt)}">`;
const familyUrl=k=>'/products.html?category='+k;
const appUrl=k=>'/applications.html?industry='+k;
const detail=p=>'/products/'+p.id+'.html';
const mark=`<a href="/" class="brand" aria-label="SJ IMPEX LLP home"><span class="mark"></span><span>SJ IMPEX <b>LLP</b></span></a>`;
const eyebrow=s=>`<div class="eyebrow">${s}</div>`;
const quoteBtn=(label='Request a quote',classes='gold',extra='')=>`<button class="btn ${classes}" data-quote ${extra}>${label}</button>`;
const footer=`<footer><div class="wrap footgrid"><div>${mark}<p>Electronic components and LED lighting<br>Grant Road East, Mumbai 400007, India.</p></div>
<div><h3>Products</h3>${entries(groups).map(([k,g])=>`<a href="${familyUrl(k)}">${g[0]}</a>`).join('')}</div>
<div><h3>SJ IMPEX LLP</h3><a href="/about.html">About us</a><a href="/brands.html">Dealerships</a><a href="/applications.html">Applications</a><a href="/products.html?brand=aprica">Aprica Components</a><a href="/lighting.html">Aprica Lighting</a><a href="/contact.html">Contact</a></div>
<div><h3>Sales enquiries</h3><a href="mailto:${contact.email}">${contact.email}</a><a href="tel:${contact.dial}">${contact.phone}</a><p>Mon–Sat, 10 am to 6 pm IST</p></div></div><div class="wrap end"><span>© ${new Date().getFullYear()} SJ IMPEX LLP</span><span>Aprica is a brand of SJ IMPEX LLP.</span><a href="/privacy.html">Privacy</a></div></footer>`;
const menu=(title,name,links,all,link)=>`<div class="drop"><button aria-expanded="false" data-menu="${name}" aria-controls="${name}">${title} ${icon('down',15)}</button><div id="${name}" class="dropbody" hidden>${links}<a class="menuall" href="${link}">${all}</a></div></div>`;
const header=`<a href="#main" class="skip">Skip to content</a><header><div class="wrap navrow">${mark}
<nav id="nav" aria-label="Main navigation">
<a href="/about.html">About us</a>
<a href="/brands.html">Dealerships</a>
${menu('Aprica','apnav','<a href="/products.html?brand=aprica">Aprica Components</a><a href="/lighting.html">Aprica Lighting</a>','About Aprica','/#aprica')}
${menu('Products','pnav',entries(groups).map(([k,g])=>`<a href="${k==='lighting'?'/lighting.html':familyUrl(k)}">${g[0]}</a>`).join(''),'All products','/products.html')}
${menu('Applications','anav',entries(industries).map(([k,g])=>`<a href="${appUrl(k)}">${g[0]}</a>`).join(''),'Application guide','/applications.html')}
<a href="/contact.html">Contact</a></nav>
<div class="navact"><button class="plain searchbtn" data-search aria-label="Search products">${icon('search',23)}</button><i></i>
${quoteBtn('<span class="wide">Enquiry</span><span class="narrow">Enquire</span><span data-count hidden></span>')}
<button class="plain hamburger" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu',23)}</button></div></div></header>`;
const close=`<button class="plain close" aria-label="Close" data-close>${icon('close',23)}</button>`;
const input=(id,placeholder)=>`<label class="find">${icon('search',21)}<input type="search" id="${id}" aria-label="Search products" placeholder="${placeholder}" autocomplete="off"></label>`;
const searchDlg=`<dialog id="searchbox" aria-labelledby="searchtitle"><div class="dlgheading"><h2 id="searchtitle">Search products</h2>${close}</div>${input('globalq','Product, brand or specification')}<div id="suggest"></div><a class="btn dark" id="allresults" href="/products.html">View all products</a></dialog>`;
const quoteDlg=`<dialog id="quote" aria-labelledby="qtitle"><div class="dlgheading"><h2 id="qtitle">Your enquiry</h2>${close}</div>
<form id="qform"><p class="muted">SJ IMPEX LLP · Sales enquiries</p>
<div id="basket"></div><div class="row compact actions"><button type="button" class="textbtn" data-choose>${icon('plus',17)} Add a product</button><a href="/products.html">Browse catalogue</a></div>
<label>Enquiry type<select name="kind"><option>Pricing and availability</option><option>Datasheet</option><option>Samples</option><option>Lighting project</option><option>General enquiry</option><option>Component selection</option></select></label>
<div class="two"><label>Your name<input autocomplete="name" name="person" maxlength="80" placeholder="Full name"></label><label>Company<input autocomplete="organization" name="company" maxlength="90" placeholder="Company name"></label></div>
<label>Your message<textarea rows="4" name="notes" maxlength="6000" placeholder="Part numbers, specifications, quantities or bill of materials"></textarea></label>
<p class="hint">Email and WhatsApp open a draft for review. Attachments can be added before sending.</p>
<div class="buttons"><button class="btn dark" type="submit">${icon('mail',18)} Open email</button><button type="button" class="btn line" data-wa>${icon('chat',18)} WhatsApp</button><button type="button" class="plain" aria-label="Copy enquiry" title="Copy enquiry" data-copy>${icon('copy',19)}</button></div><div id="qstatus" role="status"></div><textarea rows="6" aria-label="Copy of enquiry" id="qcopy" readonly hidden></textarea><p class="hint">Email <a href="mailto:${contact.email}">${contact.email}</a></p></form></dialog>`;

const cta='';
const bread=(name,link)=>`<div class="crumb"><a href="/">Home</a> / ${link?`<a href="/products.html">Products</a> / `:''}${name}</div>`;
const intro=(label,title,copy)=>`<section class="intro"><div class="wrap">${eyebrow(label)}<h1>${title}</h1><p>${copy}</p></div></section>`;
const dcSizes=[
 {uf:12,v:800,l:31.5,b:18,h:33,p:27.5,d:0.8},
 {uf:20,v:800,l:42,b:24,h:44,p:37.5,d:1},
 {uf:75,v:700,l:57.5,b:35,h:50,p:52.5,d:1.2,rows:20.3}
];
const sitemap=[];
function page(path,title,desc,main,opts={}){
 const link=url+(path==='index.html'?'/':'/'+path);
 if(path!=='404.html')sitemap.push(link);
 let data={"@context":"https://schema.org","@type":"Organization",name:"SJ IMPEX LLP",url,logo:url+"/assets/monogram.webp",telephone:contact.dial,email:contact.email,brand:{"@type":"Brand",name:"Aprica",logo:url+"/assets/marks/aprica.webp"},address:{"@type":"PostalAddress",addressLocality:"Mumbai",addressRegion:"Maharashtra",addressCountry:"IN",streetAddress:"Shop Nos. 2 & 3, Ground Floor, Peddar House, Proctor Road, Grant Road East",postalCode:"400007"}};
 const banner=opts.banner||'company';
 write(path,`<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | SJ IMPEX LLP</title>
<meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#040d1a"><link rel="canonical" href="${link}">
<meta property="og:title" content="${esc(title)} | SJ IMPEX LLP"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${url}/assets/${banner}.webp"><meta property="og:url" content="${link}"><meta property="og:type" content="website">
<link rel="icon" type="image/png" href="/assets/favicon.png"><link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify(data)}</script><script defer src="/index-data.js"></script><script defer src="/app.js"></script></head>
<body>${header}<main id="main">${main}</main>${opts.hideCta?'':cta}${footer}${searchDlg}${quoteDlg}<div class="toast" role="status" hidden></div></body></html>`)
}
write('index-data.js','window.SJ = '+JSON.stringify({contact,groups,industries,products,brands,ranges,dcSizes})+';');
// Company and division pages
const aprica=`<span class="aprica-mark"><img src="/assets/marks/aprica.webp" alt="Aprica™"></span>`;
const logo=b=>`<img class="maker maker-${b.logo}" src="/assets/marks/${b.logo}.webp" alt="${esc(b.name)}">`;
const dealers=brands.filter(b=>b.authorised);
const imports=brands.filter(b=>!b.authorised);
const makerStrip=`<section class="dealerband" aria-labelledby="dealertitle"><div class="wrap">
<div class="bandtitle"><h2 id="dealertitle">Authorised dealerships</h2></div>
<div class="makerline">${dealers.map((b,i)=>`<a href="/brands.html#brand-${i}" aria-label="${esc(b.name)} full catalogue enquiries">${logo(b)}</a>`).join('')}</div>
<p>Each dealership covers the manufacturer’s complete catalogue. <a href="/brands.html">View dealerships</a></p>
</div></section>`;
const companyHero=`<section class="company-hero">
<img src="/assets/company.webp" alt="" class="hero-photo" fetchpriority="high">
<div class="wrap"><div class="hero-text">
${eyebrow('Mumbai, India')}
<h1>Electronic components<br>&amp; LED lighting</h1>
<p>SJ IMPEX LLP is an authorised distributor for seven Indian manufacturers. Its Aprica range includes capacitors, resistors, IC sockets and LED lighting.</p>
<div class="buttons"><a class="btn gold" href="/about.html">Company profile</a><a class="btn outline" href="/products.html">Product catalogue</a></div>
</div></div></section>`;
const reel=`<figure class="component-reel"><img src="/assets/reel.webp" alt="Surface-mount components on a carrier tape reel" width="1024" height="1024"></figure>`;
const story=`<section class="story-home"><div class="wrap story-layout">${reel}<div>${eyebrow('Company profile')}
<h2>SJ IMPEX LLP</h2>
<p>Based in Mumbai’s Lamington Road electronics district, SJ IMPEX supplies components to manufacturers of power converters, industrial controls, lighting equipment and appliances.</p>
<p>We supply prototype quantities and repeat production orders. Alongside our Indian dealerships, we source chip resistors, diodes and electrolytic capacitors from international suppliers.</p>
<a class="btn dark" href="/about.html">About us</a></div></div></section>`;
const divisions=`<section class="wrap divisions" id="aprica"><div class="division-intro"><div>${aprica}<h2>The Aprica range</h2></div><p>Aprica is the SJ IMPEX brand for passive components and LED lighting. Product selection, technical documentation and quotations are available directly from our Mumbai office.</p></div>
<div class="division-panels">
<article><img src="/assets/resistor.webp" alt="Axial resistors on a circuit board" loading="lazy"><div><h3>Aprica Components</h3><p>DC-link and fan regulator capacitors, suppression capacitors, resistors and IC sockets.</p><a class="btn outline" href="/products.html?brand=aprica">View components</a></div></article>
<article><img src="/assets/industrial.webp" alt="Industrial LED high bay light" loading="lazy"><div><h3>Aprica Lighting</h3><p>Street lights, floodlights and LED fixtures for factories, warehouses and commercial spaces.</p><a class="btn outline" href="/lighting.html">View lighting</a></div></article></div></section>`;
const applications=`<div class="appswitch" data-apps><div class="applist">${entries(industries).map(([key,ind],i)=>`<button data-app="${key}" aria-pressed="${!i}">${ind[0]} ${icon('next',17)}</button>`).join('')}</div><div class="appinfo" aria-live="polite"><img loading="lazy" src="/assets/p39.webp" alt=""><div><h3>Solar inverters</h3><p>${industries.solar[2]}</p><a class="btn gold" href="/products.html?industry=solar">View components</a></div></div></div>`;
const home=companyHero+makerStrip+story+divisions+`<section class="wrap block uses"><h2>Applications</h2>${applications}</section>`;
page('index.html','Electronic components & Aprica lighting','Mumbai-based distributor of electronic components and supplier of Aprica capacitors, resistors, IC sockets and LED lighting.',home);
const businessAreas=`<section class="division-directory"><div class="wrap block businesses"><div>${aprica}<h2>Business divisions</h2><p>SJ IMPEX combines authorised distribution and international sourcing with two product ranges under the Aprica brand.</p></div>
<div class="business-list">
<div><h3><a href="/brands.html">Component distribution ${icon('next',18)}</a></h3><p>SJ IMPEX holds authorised dealerships for Keltron, Desai Electronics, Elcon India, GPEL, Kusum Enterprises (KOhm), Thakor and Jimcap. The international range includes HKR, Hottech and Jackcon.</p></div>
<div><h3><a href="/products.html?brand=aprica">Aprica Components ${icon('next',18)}</a></h3><p>Aprica supplies DC-link capacitors for solar inverters and EV chargers, film capacitors for fan regulators and filters, carbon film and wire-wound resistors, and IC sockets in round-pin and right-angle configurations.</p></div>
<div><h3><a href="/lighting.html">Aprica Lighting ${icon('next',18)}</a></h3><p>LED street lights, floodlights, high bay luminaires and architectural fixtures for industrial, commercial and outdoor projects. Project services include fixture selection and lighting layouts.</p></div></div></div></section>`;
const faqs=[
 ['Manufacturer and part number','We quote against the brand and part number you specify. If you are open to alternatives, we list each option separately with its manufacturer and specifications.'],
 ['Samples and technical documentation','Send us the part number or series you are evaluating. We can provide datasheets and dimensional drawings, and check sample availability.'],
 ['Bills of materials','We can quote for several brands in one bill of materials. For each item, include the manufacturer, part number or specification, quantity and delivery date.'],
 ['Lighting projects','A site plan, mounting heights and target light levels form the basis of a lighting proposal. For existing installations, fixture quantities and wattage also support a running cost comparison.']
];
const questions=`<section class="wrap block faq"><h2>Purchasing information</h2>${faqs.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</section>`;
page('about.html','About us','SJ IMPEX LLP is a Mumbai-based distributor of electronic components and the company behind Aprica Components and Aprica Lighting.',`
<section class="wrap company-page"><div>${eyebrow('About us')}<h1>SJ IMPEX LLP</h1>
<p class="lede">SJ IMPEX LLP distributes electronic components and supplies LED lighting to equipment manufacturers, contractors and industrial customers.</p>
<p>Established in 2014, SJ IMPEX grew out of Valiant Electrosales in Mumbai’s Lamington Road electronics market. Its Grant Road office handles domestic distribution, imports and the Aprica product range.</p>
<p>Sachin Mehta has 36 years of experience in electronic component distribution.</p>
<div class="buttons"><a class="btn dark" href="/brands.html">Dealerships</a><a class="btn line" href="/contact.html">Contact</a></div></div>${reel}</section>
${businessAreas}
<section class="principles"><div class="wrap"><div>${eyebrow('Engineering and procurement')}<h2>Component sourcing</h2><p>We work with engineering teams on component selection and with purchasing teams on sample orders, bills of materials and repeat production orders.</p></div>
<div><h3>New designs</h3><p>For an Aprica DC-link capacitor, we review capacitance, bus voltage, ripple current and available board space to identify suitable ratings and terminal layouts.</p>
<h3>Approved parts</h3><p>For production orders, we quote against the specified manufacturer and part number. If an alternative is requested, we identify the proposed series and any differences in specification for approval.</p></div></div></section>
${questions}`,{banner:'reel'});
const range=k=>ranges.find(r=>r.key===k);
const rangeUrl=k=>'/products.html?brand='+k;
const brandCards=bs=>`<div class="dealer-grid">${bs.map(b=>{
 const i=brands.indexOf(b);
 return `<article id="brand-${i}"><a class="brand-logo" href="${rangeUrl(b.logo)}" aria-label="${esc(b.name)} products">${logo(b)}</a><h3>${b.company}</h3><a class="product-range" href="${rangeUrl(b.logo)}">View products ${icon('next',15)}</a><button data-quote data-brand="${i}" class="textbtn">Enquire about ${b.name}</button></article>`
}).join('')}${bs===dealers?`<aside class="parts-list"><h3>Multi-brand quotations</h3><p>One enquiry can cover a complete bill of materials.</p>${quoteBtn('Request a quote','outline')}</aside>`:''}</div>`;
page('brands.html','Authorised dealerships & international sourcing','Authorised dealerships for seven Indian manufacturers, with separate imported ranges from HKR, Hottech and Jackcon.',`
<section class="wrap dealer-page"><div class="dealer-title">${eyebrow('Distribution')}<h1>Authorised dealerships</h1><p>SJ IMPEX LLP supplies the <strong>full product range</strong> of each manufacturer below. For items outside the online catalogue, send us the part number or specification.</p></div>
${brandCards(dealers)}
<div class="import-title"><h2>International sourcing</h2><p>Imported ranges include HKR chip resistors, Hottech diodes and rectifiers, and Jackcon aluminium electrolytic capacitors.</p></div>
${brandCards(imports)}</section>
<section class="our-label"><div class="wrap row"><div>${aprica}<p>Electronic components and LED lighting from SJ IMPEX LLP.</p></div><div class="buttons"><a class="btn dark" href="${rangeUrl('aprica')}">Aprica Components</a><a class="btn line" href="/lighting.html">Aprica Lighting</a></div></div></section>`);
const makerLinks=p=>`<div class="supplier-links">${p.makers.map(k=>`<a data-supplier="${k}" href="${rangeUrl(k)}">${esc(range(k).name)}</a>`).join('')}</div>`;
const makerLogos=p=>`<div class="supplier-logos">${p.makers.map(k=>`<a data-maker="${k}" href="${rangeUrl(k)}" aria-label="${esc(range(k).name)} catalogue">${range(k).logo==='aprica'?aprica:logo(range(k))}</a>`).join('')}</div>`;
const card=p=>`<article class="product" data-id="${p.id}"><a class="to-product" href="${detail(p)}"><div class="pack">${img(p.img)}</div><div class="cardbody"><h3>${p.title}</h3><span class="card-spec"></span></div></a>${makerLinks(p)}<button type="button" class="add" data-add="${p.id}" aria-label="${p.id==='dc-link'?'Specify a DC-link capacitor':'Add '+p.title+' to enquiry'}">${p.id==='dc-link'?icon('next',18):icon('plus',18)}<span>${p.id==='dc-link'?'Specify rating':'Add to enquiry'}</span></button></article>`;
const grid=ps=>`<div class="grid">${ps.map(card).join('')}</div>`;
const tabs=(arr)=>`<div class="tabs">${arr.map(([k,v])=>`<button data-filter="${k}" aria-pressed="${k==='all'}">${v}</button>`).join('')}</div>`;
const listings=`<div class="wrap listing" id="catalogue"><div id="catalogue-brand" hidden>${aprica}</div><div class="row"><h1>Product catalogue</h1>${input('filterq','Product, rating or brand')}</div>
<p class="catalogue-note" id="all-note">Our <a href="/brands.html">authorised dealerships</a> cover each manufacturer’s full range.</p>
<p class="catalogue-note" id="range-note" hidden></p>
<div id="catalogue-help" hidden></div>
${tabs([['all','All products'],...entries(groups).map(([k,v])=>[k,v[0]])])}
<div class="filters"><select id="source" aria-label="Filter by brand"><option value="">All brands</option>${ranges.map(b=>`<option value="${b.key}">${esc(b.name)}</option>`).join('')}</select><select id="industry" aria-label="Filter by application"><option value="">All applications</option>${entries(industries).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select><button class="textbtn" id="reset">Reset</button><span role="status" id="results"></span><button data-view="grid" aria-label="Grid view" aria-pressed="true" class="plain">${icon('grid',19)}</button><button data-view="list" aria-label="List view" aria-pressed="false" class="plain">${icon('list',21)}</button></div>
<div class="empty" hidden><h2>No matching products</h2><p>Other series and unlisted parts can be quoted by manufacturer and part number.</p>${quoteBtn('Part enquiry','dark','data-query')}</div>${grid(products)}</div>`;
page('products.html','Product catalogue','Electronic components and LED lighting by brand, product family and application. Specifications, drawings and technical enquiries.',listings);
// A requirement comes first. The three drawings below illustrate documented examples.
function dcPage(p){
 const form=`<form id="requestdc" class="request-panel">
 <h2>DC-link specification</h2>
 <p>Enter a rating, range or application. All fields are optional.</p>
 <div class="two">
 <label>Capacitance<input name="cap" maxlength="70" placeholder="Value or range, e.g. 100 µF"></label>
 <label>DC voltage<input name="volt" maxlength="70" placeholder="Working or rated voltage"></label>
 <label>Application<input name="use" maxlength="100" placeholder="e.g. Solar inverter"></label>
 <label>Quantity<input name="qty" maxlength="70" placeholder="Samples or production volume"></label></div>
 <label>Other details<textarea name="more" maxlength="1100" rows="3" placeholder="Part number, dimensions, lead spacing, ripple current or any questions"></textarea></label>
 <div class="buttons"><button type="submit" class="btn dark">Review enquiry</button><button type="submit" name="sheet" class="textbtn">Request a datasheet</button></div>
 <p class="hint">You can attach drawings and reference datasheets in your email app.</p>
 </form>`;
 page('products/dc-link.html','DC-link capacitors · Aprica Components','Aprica metallised polypropylene film capacitors for DC-link applications. Electrical specifications, case dimensions and technical enquiries.',`
 <div class="wrap dc-page" data-current="dc-link">
 ${bread('<a href="/products.html?brand=aprica">Aprica Components</a> / <a href="/products.html?brand=aprica&amp;category=capacitors">Capacitors</a>',false)}
 <div class="dc-main"><div>${makerLogos(p)}<h1>DC-link capacitors</h1>
 <p>Aprica Components supplies metallised polypropylene DC-link capacitors for solar inverters, EV chargers and industrial drives.</p>
 <p>To select a suitable part, we consider the DC bus voltage, ripple current and available board space. You can request any capacitance or voltage range.</p>
 <div class="dc-pair">${img('mpp','Aprica 20 µF capacitor')}${img('mpp75','Aprica 75 µF capacitor')}</div></div>${form}</div>
 <section class="engineering">
 ${eyebrow('Engineering reference')}<h2>Example case sizes</h2>
 <p>These drawings show three examples of case size and lead pitch. We can advise on other ratings and mounting options for your design.</p>
 <div class="example-layout"><div class="mainpack"><div id="drawing" aria-live="polite"></div></div>
 <div><div class="models">${dcSizes.map((m,i)=>`<button type="button" data-model="${i}" aria-pressed="${i===1}">${m.uf} µF · ${m.v} V</button>`).join('')}</div>
 <div class="specdata" aria-live="polite"></div>
 <button class="textbtn" data-use-model>Use these ratings</button>
 <p class="hint">Nominal dimensions in millimetres. Refer to the approved part drawing for tolerances and pin layout.</p></div></div>
 </section>
 <section class="design-notes"><h2>Selection criteria</h2><div class="three">
<div><h3>DC bus voltage</h3><p>The rated voltage must account for normal operating conditions and the maximum expected bus voltage.</p></div>
<div><h3>Ripple current</h3><p>Two capacitors with the same capacitance can have different ripple current ratings. Relevant conditions include RMS current, switching frequency and ambient temperature.</p></div>
<div><h3>Mechanical fit</h3><p>Case height, lead diameter and terminal spacing determine compatibility with the board and enclosure.</p></div></div></section>
 </div>`,{banner:'mpp',hideCta:true});
}


for(const p of products){
 if(p.id==='dc-link'){dcPage(p);continue}
 const lighting=p.family==='lighting';
 const multi=p.variants.length>1;
 const tech=lighting?'Project parameters':'Selection parameters';
 const related=products.filter(x=>x.family===p.family&&x!==p).sort((a,b)=>Number(b.makers.some(k=>p.makers.includes(k)))-Number(a.makers.some(k=>p.makers.includes(k)))).slice(0,4);
 const selectMaker=p.makers.length>1?`<label>Preferred brand<select id="maker-choice"><option value="">Any listed brand</option>${p.makers.map(k=>`<option value="${k}">${esc(range(k).name)}</option>`).join('')}</select></label>`:'';
 const specifications=!lighting&&p.variants.length?`<div id="examples">${multi?`<label>${p.id==='socket'?'Pin configuration':p.makers.length>1?'Aprica reference values':'Reference options'}<select id="variant"><option value="">Other / unspecified</option>${p.variants.map(v=>`<option>${v}</option>`).join('')}</select></label>`:`<p class="rangevalue">${p.variants[0]}</p>`}</div>`:'';
 page('products/'+p.id+'.html',p.title+' · '+p.source,p.summary,`<section class="wrap item" data-current="${p.id}">${bread(`<a href="${familyUrl(p.family)}">${groups[p.family][0]}</a>`,true)}
 <div class="detail"><div><div class="pack mainpack">${img(p.img,p.title)}</div>
 ${makerLinks(p)}<p class="image-note">Image for reference. Appearance varies by series.</p></div>
 <div>${makerLogos(p)}<h1>${p.title}</h1><p>${p.summary}</p>
 <div class="choices">${selectMaker}${specifications}</div>
 <div class="key"><h3>${tech}</h3>${p.needs.map(s=>`<div>${icon('check',17)} ${s}</div>`).join('')}</div>
 <div class="buttons">${quoteBtn('Request a quote','dark',`data-product="${p.id}"`)}${quoteBtn('Request a datasheet','line',`data-product="${p.id}" data-type="1"`)}</div>
 <button class="textbtn" data-add="${p.id}">${icon('plus',18)} Add to enquiry</button>
 <div class="related"><b>Applications</b>${p.tags.map(k=>`<a href="${appUrl(k)}">${industries[k][0]}</a>`).join('')}</div></div></div>
 ${related.length?`<h2>Related products</h2>${grid(related)}`:''}</section>`,{banner:p.img});
}
page('applications.html','Applications','Find electronic components by application, from solar inverters and EV charging to controls, appliances and lighting.',`<section class="wrap block apppage"><h1>Applications</h1><p>Product families by equipment type and operating environment.</p>${applications}<div class="row"><h2 id="apptitle">Products for solar inverters</h2><a class="textbtn" href="/products.html">All products</a></div>${grid(products)}</section>`);

const calcField=(key,label,value,max,step='1')=>`<label>${label}<input name="${key}" type="number" inputmode="decimal" min="${step}" max="${max}" step="${step}" required value="${value}"></label>`;
page('lighting.html','Aprica LED lighting','Explore commercial, industrial and outdoor lighting, learn how UniMatrix works and estimate electricity costs.',`<section class="lighthead"><div class="wrap"><div class="light-badge">${aprica}</div><h1>LED lighting</h1><p>Aprica supplies LED fixtures for roads, industrial facilities and commercial interiors. Project services include fixture selection and lighting layouts.</p><div class="buttons"><a class="btn gold" href="#fixtures">Browse fixtures</a><a class="btn outline" href="#calculator">Energy calculator</a></div></div></section>
<section id="fixtures" class="wrap block"><h2>Lighting range</h2>${tabs([['all','All lighting'],...['Outdoor','Industrial','Indoor','Special applications'].map(k=>[k,k])])}${grid(products.filter(p=>p.family==='lighting'))}</section>
<section class="story"><div class="wrap split"><div class="storypic">${img('p36','UniMatrix LED array')}</div><div>${eyebrow('Stellar series')}<h2>UniMatrix LED arrays</h2><p>In selected Stellar fixtures, the UniMatrix design mounts LED chips directly on the fixture body. This arrangement provides a path for heat to move away from the LEDs. The array distributes current across the chips.</p><p>Light distribution data for individual models supports fixture spacing and layout calculations.</p>
${quoteBtn('Project enquiry','dark','data-type="3"')}</div></div></section>
<section class="wrap block" id="calculator"><h2>Lighting energy calculator</h2><p>Compare annual electricity costs at the same fixture count and operating hours.</p>
<div class="split calc"><form id="calcf" class="two">${calcField('n','Fixtures',50,100000)}${calcField('days','Days per year',300,365)}${calcField('w','Current watts per light',150,10000,'0.1')}${calcField('neww','Proposed watts per light',100,10000,'0.1')}${calcField('hours','Hours per day',12,24,'0.1')}${calcField('tariff','Tariff (₹/kWh)',8,1000,'0.01')}<button type="reset" class="textbtn">Reset example</button></form>
<div class="result"><div id="energy" aria-live="polite"></div>${quoteBtn('Include estimate in enquiry','gold','data-type="3" data-calc')}</div></div><p class="hint">Annual cost = fixtures × watts × hours per day × days per year × tariff ÷ 1,000. Estimates exclude purchase and maintenance costs. Compare light output and coverage before selecting a replacement.</p></section>`,{banner:'industrial',hideCta:true});
const contactBody=`<section class="wrap block"><div class="split contact"><div>${eyebrow('SJ IMPEX LLP')}<h1>Contact</h1>
<p><strong>Dev Mehta</strong><br>Component and lighting enquiries</p>
<div class="contactlinks"><a href="tel:${contact.dial}">${icon('phone')} ${contact.phone}</a><a href="mailto:${contact.email}">${icon('mail')} ${contact.email}</a><a rel="noopener" target="_blank" href="https://wa.me/${contact.dial.slice(1)}">${icon('chat')} WhatsApp</a></div>
<address><strong>SJ IMPEX LLP</strong><br>Shop Nos. 2 &amp; 3, Ground Floor, Peddar House<br>Proctor Road, Grant Road East<br>Mumbai 400007, India</address><p class="hint">Monday to Saturday, 10 am to 6 pm IST<br>Hours may vary on public holidays.</p></div>
<div class="result"><h2>Commercial and technical enquiries</h2><p>For a quotation, include the manufacturer, part number and quantity. If you are choosing a component for a new design, describe the application and any specifications you already have.</p><p>Lighting proposals are based on the site layout, mounting height and required light levels.</p>${quoteBtn('Prepare enquiry')}</div></div></section>`;
page('contact.html','Contact us','Contact SJ IMPEX LLP in Mumbai for component pricing, datasheets, samples and lighting projects.',contactBody,{hideCta:true});
page('privacy.html','Website privacy','How your enquiry and product selections are handled.',`<section class="wrap block legal"><h1>Website privacy</h1>
<p>Your browser saves selected products and quantities so you can move between pages. Remove items from your enquiry to clear the list. Draft contact details and messages remain in the current browser tab. You can clear the fields or close the tab to discard the draft.</p>
<p>The website prepares a draft and does not submit the form to a server. When you choose email or WhatsApp, the details you enter pass to that service as a draft. SJ IMPEX receives the message only after you send it.</p>
<p>SJ IMPEX uses the information provided to respond to enquiries. The hosting provider may record standard access logs. The site uses no advertising trackers.</p><p>Questions about your information? Email <a href="mailto:${contact.email}">${contact.email}</a>.</p></section>`,{hideCta:true});

page('404.html','Page not found','Return to the SJ IMPEX LLP catalogue.',`<section class="wrap block"><h1>Page not found</h1><p>Use the catalogue to find a component or lighting product.</p><a class="btn dark" href="/products.html">Open catalogue</a></section>`,{hideCta:true});
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemap.map(loc=>'<url><loc>'+loc+'</loc></url>').join('')+'</urlset>');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'/sitemap.xml\n');
console.log(sitemap.length+' public pages for '+products.length+' product families');
