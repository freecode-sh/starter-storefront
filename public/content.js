// Everything the shop shows lives here. Edit freely.
export const shop = {
  name: "Leafy Corner",
  tagline: "Houseplants for small spaces",
  currency: "USD",
  locale: "en-US",
};

export const categories = ["Easy care", "Low light", "Pet safe", "Pots"];

// color: placeholder art background. emoji: placeholder art icon.
// options: optional choices, e.g. { label: "Size", values: ["Small", "Large"] }
export const products = [
  { id: "monstera", name: "Swiss Cheese Plant", price: 34, category: "Easy care", color: "#7fb685", emoji: "🪴", description: "Big split leaves and fast growth. Likes bright, indirect light and a drink every week or so.", options: { label: "Size", values: ["Small", "Medium", "Large"] } },
  { id: "snake", name: "Snake Plant", price: 22, category: "Low light", color: "#9bb56f", emoji: "🌿", description: "Nearly unkillable. Happy in dim corners and forgives missed waterings.", options: { label: "Size", values: ["Small", "Large"] } },
  { id: "pothos", name: "Trailing Pothos", price: 16, category: "Low light", color: "#6fae8f", emoji: "🍃", description: "A trailing vine for shelves and hanging baskets. Easy to share cuttings." },
  { id: "spider", name: "Spider Plant", price: 14, category: "Pet safe", color: "#b6cf8c", emoji: "🌱", description: "Arching striped leaves and baby plantlets. Safe for curious cats and dogs." },
  { id: "palm", name: "Parlour Palm", price: 28, category: "Pet safe", color: "#82b37a", emoji: "🌴", description: "Soft feathery fronds that cope with low light. Pet friendly.", options: { label: "Size", values: ["Medium", "Large"] } },
  { id: "zz", name: "ZZ Plant", price: 26, category: "Easy care", color: "#5f9e7a", emoji: "🌳", description: "Glossy, tough and slow to ask for anything. Water once a month." },
  { id: "pot-clay", name: "Clay Pot", price: 12, category: "Pots", color: "#d99a73", emoji: "🏺", description: "Classic terracotta with a drainage hole and saucer.", options: { label: "Size", values: ["10 cm", "15 cm", "20 cm"] } },
  { id: "pot-white", name: "Glazed Pot", price: 18, category: "Pots", color: "#c9d3d6", emoji: "🥣", description: "Smooth white glaze that suits any plant. Saucer included.", options: { label: "Size", values: ["10 cm", "15 cm"] } },
];
