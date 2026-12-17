# Storefront

Static catalog with a browser cart. **public/content.js** needs three named exports. Exact matches on a fresh copy:
- `export const shop = {` with `name: "Common Goods"`, `look: "market"`, `title: "Everyday things worth keeping."`, `featured: ["mug", "tote", "candle"]`
- `export const categories = ["Kitchen", "Carry", "Desk", "Home"];`
- `export const products = [` followed by items like `{ id: "tea", name: "Tea", category: "Kitchen", price: 8, description: "Loose leaf", art: "jar" }`.

Keep IDs unique and stable for saved carts. Align featured IDs and category names. Set `shop.accent` to a CSS color or edit **public/theme.css** for `--font-display`, `--radius`, `--tile`. Leave app.js, cart.js, art.js, styles.css, HTML and manifests alone for catalog edits. Checkout shows a summary or drafts an email. No payments.

- **Pictures:** put photos under public/images/ and use `image: "images/mug.webp"` on the product, or use built-in art. The existing `public/app.js` renders the shop and `public/cart.js` stores the cart in localStorage. No second entry like public/js/site.js is needed.
- **Checkout:** edit `email: ""` and checkout.note in content.js for an email draft. Catalog, search, options and cart need no server. A shared order history or inventory needs persistent server data.

Static ES modules. Freecode preview serves `public/index.html` with no install or build. On Linux serve public/ on $PORT. Stock freecode.jsonc selects Worker, wrangler.jsonc serves ./public. Use these exact matches first. Read individual files for missing context.

## Only for a backend request

1. Keep public/ as assets. In a Worker project, replace `"assets": { "directory": "./public" }` in wrangler.jsonc with `"main": "src/index.js", "assets": { "directory": "./public", "run_worker_first": ["/api/*"] }`. Add `src/index.js` with a default export containing `async fetch(request, env)` for routes such as POST /api/orders.
2. For shared data add top-level `"d1_databases": [{"binding":"DB"}]`. Initialize tables with CREATE TABLE IF NOT EXISTS in the Worker and bind values via env.DB.prepare(...).bind(...). Separate src/db.js only if queries grow. No D1 setup for a stateless API.
3. In `public/app.js`, `function showCheckout() {` opens #checkout-dialog. Add an explicit confirmation button there in public/index.html. On confirmation send id, option and qty from cart.lines(). Validate them and calculate prices on the server. Report success only after the server accepts the order.
4. Preview via Worker for API and D1. A static Linux preview only serves public/. Development data is separate from published data. Payments require a provider and a server secret. Worker preview cannot call external providers.

## Looks (`look` in content.js)

| look | feels like | good for |
| --- | --- | --- |
| `"market"` | warm paper, bookish serif, arched niches | home goods, food, gifts |
| `"street"` | black and white with one loud colour, huge capitals, hard edges | sneakers, streetwear, skate, music |
| `"atelier"` | fine serif, centred, pictures in arched windows | candles, beauty, jewellery, flowers |
| `"pop"` | round letters, thick outlines, sticker shadows | toys, sweets, kids, stationery |
| `"mono"` | typewriter letters, thin rules | tech, tools, parts, records |

To change a look's colour, edit `--accent` (brand colour) and `--tint` (0 to 360, hue of the page background) in its block in `theme.css`. Dark mode is automatic.

## Shop fields

`name`, `tagline`, `look`, `accent`, `currency` ("USD", "EUR", "GBP"...), `locale`, `notice` (top strip), `delivery: { flat, freeOver }`, `hero: { eyebrow, title, text, cta }`, `featured` (up to 3 product ids for the hero), `filterLabel`, `perks: [{ title, text }]`, `story: { title, text, stats: [{ value, label }] }`, `footer: [{ title, lines }]`, `footnote`, `checkout: { note, email }`, `words`. Delete any optional one and its part of the page disappears.

## Products

Required: `id`, `name`, `price`, `category`, `description`. Optional:

- `art`: the drawing. One of `"shoe"` `"shirt"` `"hat"` `"bag"` `"ring"` `"candle"` `"jar"` `"bottle"` `"can"` `"mug"` `"bowl"` `"plant"` `"book"` `"frame"` `"box"` `"bar"` `"device"` `"blob"`. Pick the closest shape; `"blob"` suits anything else.
- `color`: main colour of the drawing, any CSS colour (`"#e4572e"`). The backdrop is tinted to match.
- `color2`: second colour (sole, label, lid, band, pot).
- `image`: a photo instead of a drawing, for example `image: "photos/tee.jpg"` with the file in `public/photos/`.
- `badge`: short label such as `"New"`.
- `compareAt`: the old price. Shows a "Save %" badge and a crossed-out price.
- `soldOut: true`
- `details`: list of short bullet points.
- `options`: choices the shopper makes. One set, or a list of sets:
  `options: { label: "Size", values: ["UK 7", "UK 8", "UK 9"], out: ["UK 8"], add: { "UK 9": 5 } }`
  `out` marks values that are sold out. `add` raises the price for a value.
- `category` may be a list when a product belongs under two chips.

## Filter chips

`categories` is the list of chips, in order. Each product's `category` must match one name exactly. Use it for whatever shoppers browse by: type, brand, scent, room. `{ name: "Citrus", color: "#f2b441" }` adds a colour dot. `filterLabel` is the small heading above the chips.

## Recipes

- **Rename buttons and headings**: `words` in `shop`, for example `words: { cart: "Bag", add: "Add to bag", shopTitle: "All sneakers" }`. Keys: `shop` `story` `help` `cart` `cartTitle` `viewCart` `shopTitle` `search` `all` `featured` `from` `product` `products` `add` `added` `soldOut` `save` `noMatch` `noMatchText` `reset` `emptyCart` `emptyCartText` `keepBrowsing` `each` `remove` `subtotal` `delivery` `free` `total` `deliveryNote` `freeDelivery` `toFreeDelivery` `checkout` `summary` `sendOrder` `back`.
- **Delivery fee**: `delivery: { flat: 5, freeOver: 50 }`. Delete it for no delivery line.
- **Take orders by email**: `checkout: { email: "orders@example.com" }` adds a button that opens the shopper's email app with the order filled in. `checkout.note` is the message in the summary.
- **New colours or fonts**: edit the chosen look's block in `public/theme.css`. Fonts must be ones already on people's devices; do not link web fonts.
- **A new look**: copy a block in `theme.css`, rename it `[data-look="mine"]`, set `look: "mine"`. `--hero` is `split`, `poster` or `center`. `--tile` (picture backdrop) is `arch`, `shelf`, `flat` or `spot`.
