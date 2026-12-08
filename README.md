# Storefront

A small online shop front end: storefront header, hero with a featured product, product grid with search and category filter, product detail dialog with options and quantity, and a cart drawer saved in the browser. The sample shop sells houseplants. No payments are connected.

There are no image files. Product pictures are drawn in the browser from each product's `hue` and `art` shape, so new products get a matching picture straight away.

## Run locally

`npx wrangler dev`

## Where to change things

- Shop name, tagline, currency, top notice, delivery fee, hero text, perks, story, footer: `public/content.js` (`shop`)
- Categories (the filter chips): `public/content.js` (`categories`)
- Products (name, price, category, description, `hue`, `art`, `badge`, `compareAt` sale price, `soldOut`, `options`, `details`): `public/content.js` (`products`)
- Which products appear in the hero: `shop.featured` in `public/content.js`
- Brand colour, background tint, fonts, corner roundness, card size: the tokens at the top of `public/styles.css`. Change `--accent` and the whole site follows, in light and dark.
- Ready-made themes (warm, playful, serious): the commented block under the tokens in `public/styles.css`
- Picture shapes (`leaf`, `blades`, `fronds`, `sprig`, `vine`, `pot`, `bowl`, `bottle`, `box`, `shapes`) and adding a new one: `SHAPES` in `public/art.js`. Picture colours: the `.art` rules in `public/styles.css`
- Product card, badges and prices: `card`, `badge` and `price` in `public/app.js`
- Product detail dialog: `#product` in `public/index.html` and `openProduct` in `public/app.js`
- Cart rules (quantities, totals, delivery fee): `public/cart.js` (no DOM code, reusable)
- Cart drawer: `#cart` in `public/index.html`, `renderCart` and `lineRow` in `public/app.js`
- Checkout summary and the "payment not connected" note: `#checkout-dialog` in `public/index.html` and `showCheckout` in `public/app.js`
- Header links, section headings, empty-state wording: `public/index.html`

## Adding real payments

Checkout only shows an order summary. To take payments, wire a hosted checkout in `showCheckout` in `public/app.js`: send `cart.lines()` to a Worker route (add `src/index.js` and `main` in `wrangler.jsonc`) that creates a payment link or checkout session with your payment provider, then redirect to the URL it returns. Keep secret keys in the Worker (`.dev.vars` locally), never in `public/`. Re-check prices on the server.
