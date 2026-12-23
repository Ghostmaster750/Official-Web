# SJ IMPEX LLP website

The website for www.sjimpexllp.com. It covers the components business, with Aprica Components, and has a separate Aprica Lighting section at `/lighting`.

The design is navy, gold and white. Scroll effects switch off for visitors who ask their device for less motion.

It is built with Next.js and exports plain static pages, so it needs no server or database.

## How it goes live

This repository is connected to Vercel. Every branch gets a test address, and whatever is merged into `main` goes live on www.sjimpexllp.com. `vercel.json` sets the build, so no Vercel settings need changing. The previous version of the site is in the history of `main`.

## Enquiries

The form opens the visitor's own email app or WhatsApp with the enquiry typed in, addressed to the details in `lib/site.js`. There is no form service to activate or keep running.

## Old links

`vercel.json` sends every old page address to its new page, so old links and Google results keep working. If you host somewhere other than Vercel, set up those redirects there.

## Change something

| To change | Edit |
| --- | --- |
| Phone, email, address, hours | `lib/site.js` |
| Products, ratings, dimensions, specifications | `lib/products.js` |
| Dealerships and imported brands | `lib/brands.js` |
| Lights | `lib/lighting.js` |
| Circuit diagrams | `lib/circuits.js` |
| 3D capacitor wording | `components/Teardown.js` |
| Colours and layout | `app/globals.css` |
| Product photos | `public/images`, keeping the same file name |

If you change a rating or specification, replace its PDF too. Open `/datasheet/<name>` on the site, such as `/datasheet/dc-link` or `/datasheet/lighting-street`, print it to PDF with no margins, and save it over the file in `public/datasheets`.

## Run it on your computer

Install Node.js 20 or newer, then:

```
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the finished site to `out`.

The wide photographs and several category images are AI-generated illustrations carried over from the previous site. They do not show a specific rating or model.
