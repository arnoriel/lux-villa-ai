import type { Property } from './types';

export const villas: Property[] = [
  {
    id: "v1",
    name: "The Royal Bali Cliff",
    location: "Uluwatu, Bali",
    price: 500,
    description: "Villa mewah di tebing dengan pemandangan laut lepas. Dilengkapi infinity pool pribadi.",
    features: ["3 Bedroom", "Infinity Pool", "Ocean View", "Butler Service"],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
    capacity: 6
  },
  {
    id: "v2",
    name: "Zen Forest Retreat",
    location: "Ubud, Bali",
    price: 350,
    description: "Suasana tenang di tengah hutan hujan Ubud. Sempurna untuk yoga dan meditasi.",
    features: ["2 Bedroom", "Yoga Deck", "Forest View", "Organic Breakfast"],
    image: "https://images.squarespace-cdn.com/content/v1/5d1e4ae0ee03d000012fc8a9/b57239dc-870d-4646-8bb3-c46ccd1e3f52/IMG_2615.jpg",
    capacity: 4
  },
  {
    id: "v3",
    name: "Modern Glass Villa",
    location: "Canggu, Bali",
    price: 450,
    description: "Desain arsitektur modern minimalis dekat dengan beach club ternama.",
    features: ["3 Bedroom", "Smart Home", "Private Gym", "Close to Beach"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000",
    capacity: 6
  }
];