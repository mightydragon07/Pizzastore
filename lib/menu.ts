export type Category = "classic" | "specialty" | "veg";
export type SizeId = "s" | "m" | "l";

export interface Pizza {
  id: string;
  name: string;
  description: string;
  /** Price of a medium (12") pie. Small and large are derived from it. */
  price: number;
  image: string;
  category: Category;
  tag?: string;
  featured?: boolean;
}

/** Unsplash helper — swap these for your own product photography when ready. */
export const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const sizes: { id: SizeId; label: string; inches: string; delta: number }[] = [
  { id: "s", label: "Small", inches: '10"', delta: -4 },
  { id: "m", label: "Medium", inches: '12"', delta: 0 },
  { id: "l", label: "Large", inches: '14"', delta: 6 },
];

export function priceFor(pizza: Pizza, size: SizeId) {
  const s = sizes.find((x) => x.id === size)!;
  return pizza.price + s.delta;
}

export const pizzas: Pizza[] = [
  {
    id: "margherita",
    name: "Margherita",
    description: "San Marzano tomatoes, fior di latte, basil, olive oil",
    price: 18,
    image: unsplash("1574071318508-1cdbab80d002"),
    category: "classic",
    tag: "Most loved",
    featured: true,
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    description: "Cup-and-char pepperoni, mozzarella, oregano, chilli oil",
    price: 22,
    image: unsplash("1534308983496-4fabb1a015ee"),
    category: "classic",
    featured: true,
  },
  {
    id: "truffle",
    name: "Truffle Funghi",
    description: "Black truffle, wild mushrooms, red onion, parmesan",
    price: 28,
    image: unsplash("1588315029754-2dd089d39a1a"),
    category: "specialty",
    tag: "Chef's pick",
    featured: true,
  },
  {
    id: "quattro",
    name: "Quattro Formaggi",
    description: "Mozzarella, gorgonzola, fontina, parmesan, honey",
    price: 24,
    image: unsplash("1513104890138-7c749659a591"),
    category: "specialty",
  },
  {
    id: "bianca",
    name: "Bianca Spinaci",
    description: "Ricotta, wilted spinach, garlic, lemon zest, no tomato",
    price: 21,
    image: unsplash("1593560708920-61dd98c46a4e"),
    category: "veg",
    tag: "New",
    featured: true,
  },
  {
    id: "garden",
    name: "Garden",
    description: "Roasted peppers, courgette, olives, cherry tomato, herb oil",
    price: 20,
    image: unsplash("1585238342024-78d387f4a707"),
    category: "veg",
  },
  {
    id: "diavola",
    name: "Diavola",
    description: "Spicy salami, nduja, fior di latte, hot honey",
    price: 25,
    image: unsplash("1628840042765-356cda07504e"),
    category: "classic",
  },
  {
    id: "rustica",
    name: "Rustica",
    description: "Crushed tomato, slow-roasted garlic, oregano, pecorino",
    price: 19,
    image: unsplash("1594007654729-407eedc4be65"),
    category: "veg",
  },
];

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "classic", label: "Classic" },
  { id: "specialty", label: "Specialty" },
  { id: "veg", label: "Vegetarian" },
];

export const FREE_DELIVERY_AT = 40;
export const DELIVERY_FEE = 4;

export const shop = {
  name: "Orca Pizza",
  street: "123 Pizza Street",
  area: "Cross Road, Galle",
  phone: "(123) 123-PIZZA",
  phoneHref: "tel:+112312374992",
  email: "hello@orcapizza.com",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Cross+Road+Galle",
  timeZone: "Asia/Colombo",
  /** 0 = Sunday. Hours in 24h, shop local time. */
  hours: [
    { days: "Mon – Thu", open: 11, close: 22, label: "11am – 10pm", dayIdx: [1, 2, 3, 4] },
    { days: "Fri – Sun", open: 11, close: 23, label: "11am – 11pm", dayIdx: [5, 6, 0] },
  ],
};
