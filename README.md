# Storefront

A small online shop front end: product grid, search, category filter, product detail dialog and a cart drawer saved in the browser. Sample shop sells houseplants. No payments are connected.

## Run locally

`npx wrangler dev`

## Where to change things

- Shop name, tagline, currency, categories: `public/content.js` (`shop`, `categories`)
- Products (name, price, category, description, colour, emoji, options): `public/content.js` (`products`)
- Colours, fonts, radius: CSS variables at the top of `public/styles.css`
- Product card or detail layout: `renderGrid` and `openProduct` in `public/app.js`
- Cart rules (quantities, totals, shipping, discounts): `public/cart.js` (no DOM code, reusable)
- Cart drawer markup: `public/index.html` (`#cart`) and `renderCart` in `public/app.js`
- Checkout summary and the "payment not connected" note: `#checkout` in `public/index.html`
- Page title and header: `public/index.html`

## Adding real payments

Checkout only shows an order summary. To take payments, wire a hosted checkout in the `checkout` click handler in `public/app.js`: send `cart.lines()` to a Worker route (add `src/index.js` and `main` in `wrangler.jsonc`) that creates a payment link or checkout session with your provider (Stripe Checkout, Shopify Buy Button, PayPal, etc.), then redirect to the URL it returns. Keep secret keys in the Worker (`.dev.vars` locally), never in `public/`. Re-check prices on the server.
