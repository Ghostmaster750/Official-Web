# SJ Impex LLP website

The website for www.sjimpexllp.com. It covers the components business, with Aprica Components, and has a separate Aprica Lighting section at `/lighting`.

The design is navy, gold and white, and follows the brand guidelines of December 2026. Scroll effects switch off for visitors who ask their device for less motion.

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

**Link previews.** The pictures that WhatsApp and LinkedIn show are in `public/share`, 1200 × 630, one for each page. Navy is SJ Impex, Indigo is Aprica Components, and the darkest is Aprica Lighting. A new page uses the home picture until it has its own.

**PDFs.** Every Aprica part has its own datasheet in `public/datasheets`, named after the part. The product list is `public/SJ-Impex-LLP-product-list.pdf`. The page behind each PDF is in `print`, under the same name. To change a value:

1. Change it in `lib/products.js` or `lib/lighting.js`, and in the page in `print`.
2. On a datasheet, raise the issue number and the month at the top.
3. Open the page in Chrome and print it to PDF: no margins, background graphics on. Save it over the old file.

`sheet` in `lib/products.js` says which PDF belongs to which part. `npm test` tells you if a file is missing, or if one is no longer used.

**Search engines.** After a content change, update the date in `app/sitemap.js`.

## Run it on your computer

Install Node.js 20 or newer, then:

```
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the finished site to `out`. `npm test` checks the calculators, the search and the parts-list reader.

The wide photographs and several category images are AI-generated illustrations carried over from the previous site. They do not show a specific rating or model.

## Brand rules the site keeps

- One gold button on a screen, for the main action. Every other button is outlined, navy or white.
- Each page ends with a marker and a person to call: a gold diamond for SJ Impex, a sun for Aprica Lighting. It is in `components/Footer.js`.
- Headlines and text are Anek. Table heads, captions and footers use its narrow width. The font files are in `app/fonts`, under the Open Font Licence.
- Write SJ Impex and Aprica in a sentence. SJ Impex LLP is for legal lines and labels.
- Write 700 V DC and 310 V AC, with the spaces. The search still understands 700VDC.
- Logos come from the files in `public`. Never type them.
