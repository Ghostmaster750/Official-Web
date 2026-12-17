# SJ IMPEX LLP · Aprica

Version 4 lists DC-link capacitors under Aprica Components and groups round-pin and right-angle IC sockets under IC sockets. Selecting a brand filters the catalogue and keeps that choice in the quotation. The company profile is at /about.html. The seven dealerships at /brands.html cover full catalogues. Three international brands are listed separately. The Aprica and supplier logos are stored in dist/assets/marks.

The ZIP contains the source and assets. Vercel generates all pages, the search index and the sitemap during the build. For an offline review, open SJ-IMPEX-Preview-v4.html, supplied separately, in a browser. Keep that preview out of the deployment.

## Publish on Vercel

1. Unzip the package. Upload the contents to the root of your GitHub repository. Keep the dist folder, the three .mjs files and vercel.json together. Use a fresh branch or repository if your existing site has its own framework or configuration.
2. Import the repository into Vercel or connect your existing project to it. Select the directory containing vercel.json as the project root. The included configuration uses the Other preset, runs the build and checks, and serves dist. No API keys, databases or package installation are needed.
3. Test the Vercel preview before directing public traffic to it. Check the catalogue, enquire about two parts and verify both the email and WhatsApp recipients on your device.
4. Set www.sjimpexllp.com as the production domain and redirect sjimpexllp.com to it. Use the DNS records shown for your Vercel project. Leave existing mail records intact.

## Updating the site

- Edit catalogue.mjs to change products, brands, applications and contact details. The fifth argument of add() lists space-separated brand keys. It supplies the makers array for the catalogue, search and enquiry form. When a supplier changes, review the matching entry in the ledger in check.mjs. The DC-link dimensions and regional domain are in build.mjs. Update the matching checks in check.mjs if you change those entries.
- Change the page layout and text in build.mjs. Edit dist/style.css for visual styles and dist/app.js for browser behaviour. Images, icons and the Inter font are in dist/assets. Keep the font licence with the font.
- Vercel regenerates HTML and the search index on deployment. Avoid editing the generated HTML and index-data.js by hand. Run the same checks locally with a current Node.js LTS release.
- Use a web server at the site root. The generated pages use root-relative links and need the server. The separate offline preview embeds its own assets.

```sh
node build.mjs
node check.mjs
python -m http.server 8080 --directory dist
```

Open http://localhost:8080/ in a browser. On Windows, use py instead of python if needed.

## Enquiries and launch review

The basket remembers selected items and quantities in the visitor's browser. Draft text and contact fields stay in the current browser tab when a visitor moves between pages. The email and WhatsApp buttons prepare a draft to Dev Mehta. The buyer reviews and sends it through their own app and can attach a BOM or drawings there. The copy option works without an email handler. There is no server-side inbox, tracking pixel or automatic message delivery.

The catalogue presents selected product families for enquiry. On /products/dc-link.html visitors may specify any rating, enter a range or give only their application. The site treats all three sets of dimensions as examples. It makes no live stock, pricing, certification or delivery commitments. Datasheets are supplied on request. Before launch, confirm the company details, dealership status and permission to use the supplied artwork and product photographs on the public site. Kusum and KOhm are grouped per the supplied components list. International names are sourcing options. The site combines existing product photography with illustrative AI images for component categories, lighting and the company profile. Details such as printed ratings, finishes and terminal counts are only representative. Consult the approved part drawing for the specific item. Case colour and physical appearance can vary. The 12, 20 and 75 µF DC-link drawings use nominal dimensions in the supplied specification sheets. The latest approved model drawing takes precedence for engineering use.
