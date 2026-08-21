const plants = [
  // Indoor Plants
  {
    id: 1,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2e4b?auto=format&fit=crop&w=500&q=80",
    description: "A hardy indoor plant that thrives with minimal care."
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80",
    description: "An elegant flowering plant that brightens indoor spaces."
  },
  {
    id: 3,
    name: "ZZ Plant",
    category: "Indoor Plants",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80",
    description: "A low-maintenance plant perfect for homes and offices."
  },
  {
    id: 4,
    name: "Spider Plant",
    category: "Indoor Plants",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80",
    description: "A popular indoor plant known for its attractive foliage."
  },
  {
    id: 5,
    name: "Rubber Plant",
    category: "Indoor Plants",
    price: 26.99,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80",
    description: "A beautiful plant with glossy green leaves."
  },
  {
    id: 6,
    name: "Monstera",
    category: "Indoor Plants",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1614594576324-7b4f4b5b5e4b?auto=format&fit=crop&w=500&q=80",
    description: "A tropical favorite with distinctive split leaves."
  },

  // Aromatic Plants
  {
    id: 7,
    name: "Lavender",
    category: "Aromatic Plants",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=500&q=80",
    description: "A fragrant plant known for its calming aroma."
  },
  {
    id: 8,
    name: "Rosemary",
    category: "Aromatic Plants",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=500&q=80",
    description: "A fragrant herb commonly used in cooking."
  },
  {
    id: 9,
    name: "Mint",
    category: "Aromatic Plants",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1e9?auto=format&fit=crop&w=500&q=80",
    description: "A refreshing aromatic herb that grows quickly."
  },
  {
    id: 10,
    name: "Basil",
    category: "Aromatic Plants",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=500&q=80",
    description: "A popular culinary herb with a fresh aroma."
  },
  {
    id: 11,
    name: "Lemongrass",
    category: "Aromatic Plants",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1603905179139-db12ab535b1a?auto=format&fit=crop&w=500&q=80",
    description: "A fragrant grass with a fresh citrus scent."
  },
  {
    id: 12,
    name: "Thyme",
    category: "Aromatic Plants",
    price: 10.49,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=500&q=80",
    description: "A versatile aromatic herb used in many dishes."
  },

  // Succulent Plants
  {
    id: 13,
    name: "Aloe Vera",
    category: "Succulent Plants",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80",
    description: "A popular succulent with thick, useful leaves."
  },
  {
    id: 14,
    name: "Jade Plant",
    category: "Succulent Plants",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&w=500&q=80",
    description: "A charming succulent with thick oval leaves."
  },
  {
    id: 15,
    name: "Echeveria",
    category: "Succulent Plants",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1515402587791-7f5b7f5b7f5b?auto=format&fit=crop&w=500&q=80",
    description: "A colorful rosette-shaped succulent."
  },
  {
    id: 16,
    name: "Haworthia",
    category: "Succulent Plants",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1525490829609-d166ddb58678?auto=format&fit=crop&w=500&q=80",
    description: "A compact succulent ideal for small spaces."
  },
  {
    id: 17,
    name: "String of Pearls",
    category: "Succulent Plants",
    price: 21.99,
    image: "https://images.unsplash.com/photo-1597055181300-0f5c6c6d8d4e?auto=format&fit=crop&w=500&q=80",
    description: "A trailing succulent with distinctive bead-like leaves."
  },
  {
    id: 18,
    name: "Zebra Haworthia",
    category: "Succulent Plants",
    price: 14.49,
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80",
    description: "A striking compact succulent with striped leaves."
  }
];

export default plants;