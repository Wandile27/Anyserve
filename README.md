# AnyServe website v6

Your original home page, hero and top bar, kept as they were, plus a detail page for every service. Static HTML/CSS/JS only, so it runs on GitHub Pages as-is.

## Pages
- `index.html` Home: the overview of everything you offer (original layout, photos and hero)
- `it-services.html`, `networking.html`, `cctv.html`, `solutions.html` Service pages: what's included, rough prices, how it works, FAQ
- `websites.html` Websites & Digital: pricing tabs for Websites, Hosting & care, Cloud & backup, Business phones
- `anytill.html` AnyTill: features, real screenshots, demo till, hardware planner, pricing, FAQ
- `quote.html` Quote builder (estimate, then send by email or WhatsApp)
- `terms.html`, `privacy.html`, `refunds.html`, `404.html`
- `forms/` The detailed request forms (unchanged)

## The Ask AnyServe helper
It lives in the top bar next to "Get a quote" on every page. It answers from your own service information in the browser (not a live AI, nothing is sent anywhere). Add answers in `assets/js/site.js` (the `KB` list).

## Settings: `assets/js/config.js`
- `whatsapp`: your number, or `""` to hide all WhatsApp buttons
- `showPrices`: `false` hides every rand amount on the new pages
- `prices`: every price on the service pages, quote builder and helper. Change one number and it updates everywhere.
The home page website pricing section is still plain text in `index.html` (search for `R2,500`).

## Deploy on GitHub Pages
1. Replace the contents of your repository with everything in this folder (keep `CNAME` and `.nojekyll`).
2. Commit. The site updates in a minute or two.
3. Submit `https://anyserve.co.za/sitemap.xml` in Google Search Console.

## Check before you publish
- Prices are my proposals. Confirm supplier costs for CCTV and POS hardware.
- Photos load from Unsplash and fonts from Google Fonts, as on your original site. The privacy page says so.
- Have an attorney read the terms, privacy and refunds pages once.
- Keep the MIT copyright notice inside the AnyTill software.
