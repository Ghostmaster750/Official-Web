# SJ IMPEX LLP website

The website for www.sjimpexllp.com. It covers the components business, with Aprica Components, and has a separate Aprica Lighting section at `/lighting`.

The design is navy, gold and white. Scroll effects switch off for visitors who ask their device for less motion.

It is built with Next.js and exports plain static pages, so it needs no server or database.

## How it goes live

This repository is connected to Vercel. Every branch gets a test address, and whatever is merged into `main` goes live on www.sjimpexllp.com. `vercel.json` sets the build, so no Vercel settings need changing. The previous version of the site is in the history of `main`.

## Enquiries

The form opens the visitor's own email app or WhatsApp with the enquiry typed in, addressed to the details in `lib/site.js`. There is no form service to activate or keep running.

Visitors can paste rows from Excel into the form. `lib/bom.js` reads the quantities and matches what it can to the catalogue. Links have a length limit, so a very long list is copied for the visitor to paste into the message.

## Old links

`vercel.json` sends every old page address to its new page, so old links and Google results keep working. If you host somewhere other than Vercel, set up those redirects there.

## Change something

| To change | Edit |
| --- | --- |
| Phone, email, address, hours | `lib/site.js`, and `public/sj-impex.vcf` for the contact card |
| Products, ratings, dimensions, specifications | `lib/products.js` |
| The "What to check" notes on product pages | `lib/notes.js` |
| Dealerships, imported brands, categories, applications | `lib/brands.js` |
| Tools and guides | `lib/guides.js`, `components/tools`, `app/(site)/guides` |
| Lights | `lib/lighting.js` |
| Circuit diagrams | `lib/circuits.js` |
| 3D capacitor wording | `components/Teardown.js` |
| Oscilloscope traces ("See what it does") | `lib/scopes.js` |
| 3D models of the Aprica parts | `lib/part3d.js`. Sizes come from `lib/products.js` |
| Names on the home photo | `components/HeroParts.js` |
| Picture of makers running into one quotation | `components/Route.js`. Makers come from `lib/brands.js` |
| Light colour switch | `components/LightColour.js` |
| Colours and layout | `app/globals.css` |
| Photos and logos | `public/images` and `public/brands`, keeping the same file name |

**Photos.** Replace the original and keep its name. Every build makes the smaller sizes that phones and laptops download (`scripts/images.mjs`). A new product also needs an entry in `lib/notes.js` and a line under its category in `lib/brands.js`. `npm test` tells you if one is missing.

**Link previews.** The pictures that WhatsApp and LinkedIn show are in `public/share`, 1200 × 630, one for each page. A new page uses the home picture until it has its own.

**PDFs.** If you change a rating or specification, replace its PDF too. Open `/datasheet/<name>` on the site, such as `/datasheet/dc-link`, `/datasheet/lighting-street` or `/datasheet/line-card`, print it to PDF with no margins, and save it over the file in `public/datasheets`.

**Search engines.** After a content change, update the date in `app/sitemap.js`.

## Run it on your computer

Install Node.js 20 or newer, then:

```
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the finished site to `out`. `npm test` checks the calculators, the search and the parts-list reader.

The wide photographs and several category images are AI-generated illustrations carried over from the previous site. They do not show a specific rating or model.
