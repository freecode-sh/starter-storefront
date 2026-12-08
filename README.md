# Storefront

An online shop that already works: hero, product grid with search and filter chips, product pop-up with sizes or other options, cart saved in the browser, checkout summary. No server, no build step, no image files needed.

## Make it yours

1. **`public/content.js`** holds the whole shop: name, texts, look, filters, products, delivery, checkout. Replace this one file with the new shop. It is the only file most requests need.
2. **`public/theme.css`** only if no ready look fits: change colours, fonts or corners in the block of the look you chose.

Do not open anything else to change products, pictures, wording, colours or layout.

## Leave alone

`public/app.js`, `public/art.js`, `public/cart.js`, `public/styles.css`, `public/index.html`, `wrangler.jsonc`, `freecode.jsonc`, `LICENSE`. They contain nothing about any one shop. There is no text to edit in `index.html`.

## Looks (`look` in content.js)

| look | feels like | good for |
| --- | --- | --- |
| `"market"` | warm paper, bookish serif, arched niches | home goods, food, gifts |
| `"street"` | black and white with one loud colour, huge capitals, hard edges | sneakers, streetwear, skate, music |
| `"atelier"` | fine serif, centred, pictures in arched windows | candles, beauty, jewellery, flowers |
| `"pop"` | round letters, thick outlines, sticker shadows | toys, sweets, kids, stationery |
| `"mono"` | typewriter letters, thin rules | tech, tools, parts, records |

To change a look's colour, edit `--accent` (brand colour) and `--tint` (0 to 360, hue of the page background) in its block in `theme.css`. Dark mode is automatic.

## Everything `shop` accepts

`name`, `tagline`, `look`, `currency` ("USD", "EUR", "GBP"...), `locale`, `notice` (top strip), `delivery: { flat, freeOver }`, `hero: { eyebrow, title, text, cta }`, `featured` (up to 3 product ids for the hero), `filterLabel`, `perks: [{ title, text }]`, `story: { title, text, stats: [{ value, label }] }`, `footer: [{ title, lines }]`, `footnote`, `checkout: { note, email }`, `words`. Delete any optional one and its part of the page disappears.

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

- **A different shop**: replace `public/content.js`. Keep the three exports `shop`, `categories`, `products` and choose a `look`.
- **Add a product**: add one line to `products`.
- **Sizes, scents, colours**: `options` on the product. Two sets (size and colour) is a list: `options: [{ label: "Size", values: [...] }, { label: "Colour", values: [...] }]`.
- **Sale**: add `compareAt` with the old price.
- **Rename buttons and headings**: `words` in `shop`, for example `words: { cart: "Bag", add: "Add to bag", shopTitle: "All sneakers" }`. Keys: `shop` `story` `help` `cart` `cartTitle` `viewCart` `shopTitle` `search` `all` `featured` `from` `product` `products` `add` `added` `soldOut` `save` `noMatch` `noMatchText` `reset` `emptyCart` `emptyCartText` `keepBrowsing` `each` `remove` `subtotal` `delivery` `free` `total` `deliveryNote` `freeDelivery` `toFreeDelivery` `checkout` `summary` `sendOrder` `back`.
- **Delivery fee**: `delivery: { flat: 5, freeOver: 50 }`. Delete it for no delivery line.
- **Take orders by email**: `checkout: { email: "orders@example.com" }` adds a button that opens the shopper's email app with the order filled in. `checkout.note` is the message in the summary.
- **New colours or fonts**: edit the chosen look's block in `public/theme.css`. Fonts must be ones already on people's devices; do not link web fonts.
- **A new look**: copy a block in `theme.css`, rename it `[data-look="mine"]`, set `look: "mine"`. `--hero` is `split`, `poster` or `center`. `--tile` (picture backdrop) is `arch`, `shelf`, `flat` or `spot`.
- **Real payments**: needs a server. In `showCheckout` in `public/app.js`, send `cart.lines()` to a Worker route (add `src/index.js` and `main` in `wrangler.jsonc`) that creates a checkout session with a payment provider, then redirect to its URL. Keep keys in the Worker and re-check prices there.

## How it works

`index.html` loads `app.js`, which reads `content.js` and draws the page. `cart.js` keeps the cart in the browser's `localStorage`. Nothing is fetched from another site.

## Run locally

`npx wrangler dev`
