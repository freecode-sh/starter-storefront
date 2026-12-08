// THE SHOP. Everything the page shows comes from this file. Replace it to make a different shop.
// Optional fields can be deleted. README.md lists every option.
export const shop = {
  name: "Common Goods",
  tagline: "Useful things, made well",
  look: "market", // "market" "street" "atelier" "pop" "mono"  (see public/theme.css)
  currency: "USD",
  locale: "en-US",
  notice: "Free delivery over $60. Sample shop, nothing is really for sale.",
  delivery: { flat: 6, freeOver: 60 }, // flat fee, free at or above freeOver
  hero: {
    eyebrow: "Autumn edit",
    title: "Everyday things worth keeping.",
    text: "A short shelf of mugs, bags and desk goods from small workshops. Nothing here is made to be thrown away.",
    cta: "Shop the shelf",
  },
  featured: ["mug", "tote", "candle"], // up to 3 product ids shown in the hero
  filterLabel: "Browse by room", // small heading above the filter chips
  perks: [
    { title: "Made in small batches", text: "Each maker is named on the tag." },
    { title: "Repairs for life", text: "Send it back and we mend it." },
    { title: "Plastic-free post", text: "Paper, card and string only." },
  ],
  story: {
    title: "A shop with a short shelf",
    text: "We stock forty things, not four thousand. Each one has been used at home for a season before it goes on sale.",
    stats: [
      { value: "40", label: "things on the shelf" },
      { value: "12", label: "small workshops" },
      { value: "2 to 4", label: "days to your door" },
    ],
  },
  footer: [
    { title: "Visit", lines: ["12 Example Lane", "Tuesday to Saturday", "10am to 6pm"] },
    { title: "Help", lines: ["Delivery in 2 to 4 days", "Returns within 30 days", "hello@example.com"] },
  ],
  footnote: "Sample shop. Payments are not connected.",
  checkout: {
    note: "Payment is not connected. This is a demo, so no order has been placed and no money is taken.",
    email: "", // set an address to add a "Send order by email" button
  },
  words: {}, // rename any button or heading, e.g. { cart: "Bag", add: "Add to bag" }
};

// The filter chips. A name, or { name, color } to show a colour dot. Products join one with `category`.
export const categories = ["Kitchen", "Carry", "Desk", "Home"];

// Product: id, name, price, category, description. Optional: art, color, color2, image, badge, compareAt,
// soldOut, details, options { label, values, add, out }.
// art: "shoe" "shirt" "hat" "bag" "ring" "candle" "jar" "bottle" "can" "mug" "bowl" "plant" "book" "frame"
//      "box" "bar" "device" "blob"
export const products = [
  { id: "mug", name: "Stoneware Mug", price: 18, category: "Kitchen", art: "mug", color: "#c8643c", color2: "#f3e6d0", badge: "Bestseller",
    description: "A heavy, hand-thrown mug that keeps tea hot.", details: ["Dishwasher safe", "Holds 350 ml"],
    options: { label: "Glaze", values: ["Rust", "Oat", "Ink"] } },
  { id: "tote", name: "Canvas Tote", price: 32, category: "Carry", art: "bag", color: "#2f5d50", color2: "#e9dfc6",
    description: "Thick cotton canvas with a pocket inside.", options: { label: "Size", values: ["Day", "Market"], add: { Market: 8 } } },
  { id: "candle", name: "Fig Leaf Candle", price: 24, compareAt: 30, category: "Home", art: "candle", color: "#7d8f4e",
    description: "Soy wax, cotton wick, about 40 hours.", details: ["Hand poured", "Refill the jar for less"] },
  { id: "notebook", name: "Field Notebook", price: 12, category: "Desk", art: "book", color: "#27456b", color2: "#f0c44c",
    description: "Dot grid, sewn spine, lies flat.", options: { label: "Size", values: ["A6", "A5"], add: { A5: 4 } } },
  { id: "bottle", name: "Steel Bottle", price: 28, category: "Carry", art: "bottle", color: "#8a9aa8", color2: "#1f2b38", badge: "New",
    description: "Keeps water cold all day. No plastic taste." },
  { id: "fern", name: "Desk Fern", price: 16, category: "Desk", art: "plant", color: "#4f8a5b", color2: "#d98c5f",
    description: "A small fern in a clay pot. Likes shade." },
  { id: "print", name: "Hillside Print", price: 40, category: "Home", art: "frame", color: "#d9793d", color2: "#f2c14e", soldOut: true,
    description: "A3 risograph print, framed in black ash." },
  { id: "soap", name: "Oat Soap", price: 8, category: "Home", art: "bar", color: "#e6d3a8", color2: "#7a5c3a",
    description: "Cold-process bar with oats and honey." },
];
