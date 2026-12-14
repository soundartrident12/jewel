export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  compareAt?: number;
  image: string;
  secondImage?: string;
};

export const products: Product[] = [
  { id: 1, name: "Radiant Jadau Kundan Kasulu Haram With Pearl Drops", category: "Necklaces", price: 4750, compareAt: 5500, image: "/images/haram-pearl.jpg", secondImage: "/images/haram-emerald.jpg" },
  { id: 2, name: "Regal Jadau Kundan Kasulu Haram With Emerald Drops", category: "Necklaces", price: 4550, compareAt: 5550, image: "/images/haram-emerald.jpg" },
  { id: 3, name: "Elegant Jadau Kundan Drop Earrings", category: "Earrings", price: 1050, compareAt: 1150, image: "/images/earrings-chandbali.jpg" },
  { id: 4, name: "Designer Jadau Kundan Jhumki Earrings", category: "Earrings", price: 1450, compareAt: 1500, image: "/images/earrings-jhumki.jpg" },
  { id: 5, name: "Floral Studded Jadau Kundan Chandbali Earrings", category: "Earrings", price: 1200, compareAt: 1400, image: "/images/earrings-chandbali.jpg" },
  { id: 6, name: "Ethnic Triple Layer Polki Necklace", category: "Necklaces", price: 6800, compareAt: 8500, image: "/images/polki-necklace.jpg" },
  { id: 7, name: "Jadau Kundan Locket With Unique Design Hangings", category: "Pendants", price: 2400, compareAt: 2800, image: "/images/pendant.jpg" },
  { id: 8, name: "Regal Kundan Beads And Pearls Choker", category: "Chokers", price: 1250, compareAt: 1450, image: "/images/choker.jpg" }
];

export const categories = [
  ["Necklaces", "/images/haram-pearl.jpg"],
  ["Earrings", "/images/earrings-chandbali.jpg"],
  ["Pendants", "/images/pendant.jpg"],
  ["Bangles", "/images/choker.jpg"],
  ["Maang Tikka", "/images/earrings-jhumki.jpg"],
  ["Chokers", "/images/choker.jpg"]
] as const;
