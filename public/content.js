// Everything the shop shows lives here. Edit freely; optional fields can be deleted.
export const shop = {
  name: "Leafy Corner",
  tagline: "Houseplants for small spaces",
  currency: "USD",
  locale: "en-US",
  notice: "Free delivery on orders over $60. Sample shop, nothing is really for sale.", // optional top strip
  delivery: { flat: 6, freeOver: 60 }, // optional: flat fee, free at or above freeOver
  hero: {
    eyebrow: "New season, fresh leaves",
    title: "Greenery that fits on a windowsill.",
    text: "Easy-going houseplants and simple pots, picked for flats, desks and dim corners. Every plant arrives potted with a care card.",
    cta: "Shop the collection",
  },
  featured: ["monstera", "pot-clay"], // product ids shown in the hero: big tile, small tile
  perks: [
    { title: "Arrives potted", text: "Ready for the shelf, no repotting needed." },
    { title: "30-day plant promise", text: "If it wilts in a month, we replace it." },
    { title: "Care card included", text: "Light and watering notes for every plant." },
  ],
  story: {
    title: "A small shop for small spaces",
    text: "Leafy Corner started on one crowded windowsill. We only stock plants we have kept alive ourselves, in rooms with ordinary light and busy owners.",
    stats: [
      { value: "40+", label: "plants tested at home" },
      { value: "2 to 4", label: "days to your door" },
      { value: "30", label: "day plant promise" },
    ],
  },
  footer: [
    { title: "Visit", lines: ["12 Example Lane", "Open Tuesday to Saturday", "10am to 6pm"] },
    { title: "Help", lines: ["Delivery in 2 to 4 days", "Returns within 30 days", "hello@example.com"] },
  ],
};

export const categories = ["Easy care", "Low light", "Pet safe", "Pots"];

// Each product: id, name, price, category, description are required. Optional:
//   hue        0 to 360, colours the generated picture (30 orange, 90 lime, 150 green, 220 blue, 300 pink, 350 red)
//   art        picture shape: "leaf" "blades" "fronds" "sprig" "vine" "pot" "bowl" "bottle" "box" "shapes"
//   badge      short label such as "New"
//   compareAt  the old price; shows a sale badge and a crossed-out price
//   soldOut    true to stop it being added to the cart
//   options    one set of choices, e.g. { label: "Size", values: ["Small", "Large"] }
//   details    short bullet points for the detail view
export const products = [
  { id: "monstera", name: "Swiss Cheese Plant", price: 34, category: "Easy care", hue: 152, art: "leaf", badge: "Bestseller", description: "Big split leaves and fast growth. Likes bright, indirect light and a drink every week or so.", options: { label: "Size", values: ["Small", "Medium", "Large"] }, details: ["Bright, indirect light", "Water weekly", "Grows to 1.5 m indoors"] },
  { id: "snake", name: "Snake Plant", price: 22, category: "Low light", hue: 128, art: "blades", description: "Nearly unkillable. Happy in dim corners and forgives missed waterings.", options: { label: "Size", values: ["Small", "Large"] }, details: ["Any light", "Water every 3 weeks"] },
  { id: "pothos", name: "Trailing Pothos", price: 16, category: "Low light", hue: 172, art: "vine", description: "A trailing vine for shelves and hanging baskets. Easy to share cuttings.", details: ["Low to medium light", "Water when the top soil is dry"] },
  { id: "palm", name: "Parlour Palm", price: 28, compareAt: 35, category: "Pet safe", hue: 140, art: "fronds", description: "Soft feathery fronds that cope with low light. Pet friendly.", options: { label: "Size", values: ["Medium", "Large"] }, details: ["Low to bright light", "Keep soil lightly moist", "Safe for cats and dogs"] },
  { id: "zz", name: "ZZ Plant", price: 26, category: "Easy care", hue: 160, art: "sprig", badge: "New", description: "Glossy, tough and slow to ask for anything. Water once a month." },
  { id: "spider", name: "Spider Plant", price: 14, category: "Pet safe", hue: 112, art: "fronds", soldOut: true, description: "Arching striped leaves and baby plantlets. Safe for curious cats and dogs." },
  { id: "pot-clay", name: "Clay Pot", price: 12, category: "Pots", hue: 45, art: "pot", description: "Classic terracotta with a drainage hole and saucer.", options: { label: "Size", values: ["10 cm", "15 cm", "20 cm"] }, details: ["Drainage hole", "Saucer included"] },
  { id: "pot-glazed", name: "Glazed Bowl", price: 18, category: "Pots", hue: 215, art: "bowl", description: "A smooth blue glaze that suits any plant. Saucer included.", options: { label: "Size", values: ["10 cm", "15 cm"] } },
];
