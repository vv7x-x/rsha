export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  gender: 'women' | 'men' | 'unisex';
  size: string[];
  isNew?: boolean;
  description: string;
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
}

export const products: Product[] = [
  {
    id: 1,
    name: "Velvet Rose Eau de Parfum",
    brand: "Maison Laurent",
    price: 189,
    originalPrice: 245,
    rating: 4.8,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2NDcwMzY3NXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Floral",
    gender: "women",
    size: ["30ml", "50ml", "100ml"],
    isNew: true,
    description: "An exquisite blend of velvety rose petals and sensual amber, creating an unforgettable signature scent that embodies elegance and femininity.",
    notes: {
      top: ["Pink Pepper", "Bergamot", "Mandarin"],
      middle: ["Rose Absolute", "Jasmine", "Peony"],
      base: ["Amber", "Musk", "Sandalwood"]
    }
  },
  {
    id: 2,
    name: "Oud Mystique Intense",
    brand: "Noir Collection",
    price: 265,
    rating: 4.9,
    reviews: 278,
    image: "https://images.unsplash.com/photo-1760113598448-458281957b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGdvbGR8ZW58MXx8fHwxNzY0Njc0NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Woody",
    gender: "unisex",
    size: ["50ml", "100ml"],
    description: "A rich and mysterious fragrance featuring rare oud wood, blended with warm spices and precious resins for a truly luxurious experience.",
    notes: {
      top: ["Saffron", "Cardamom", "Black Pepper"],
      middle: ["Oud", "Rose", "Patchouli"],
      base: ["Amber", "Leather", "Vetiver"]
    }
  },
  {
    id: 3,
    name: "Citrus Noir",
    brand: "Urban Essence",
    price: 145,
    rating: 4.6,
    reviews: 521,
    image: "https://images.unsplash.com/photo-1759793500112-c588839cfc6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwZnJhZ3JhbmNlJTIwYm90dGxlfGVufDF8fHx8MTc2NDY5OTkxOHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Fresh",
    gender: "men",
    size: ["30ml", "50ml", "100ml"],
    isNew: true,
    description: "A modern and sophisticated scent combining bright citrus notes with dark woods, perfect for the contemporary gentleman.",
    notes: {
      top: ["Bergamot", "Grapefruit", "Lemon"],
      middle: ["Lavender", "Sage", "Geranium"],
      base: ["Cedar", "Vetiver", "Tonka Bean"]
    }
  },
  {
    id: 4,
    name: "White Gardenia",
    brand: "Fleur Royale",
    price: 198,
    originalPrice: 245,
    rating: 4.7,
    reviews: 412,
    image: "https://images.unsplash.com/photo-1759563874667-cfb1adae0af8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHBlcmZ1bWUlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc2NDc2MjAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Floral",
    gender: "women",
    size: ["50ml", "100ml"],
    description: "Pure and luminous, this fragrance captures the delicate beauty of white gardenia in full bloom, enhanced with creamy vanilla.",
    notes: {
      top: ["Green Notes", "Pear", "Orange Blossom"],
      middle: ["Gardenia", "Tuberose", "Ylang-Ylang"],
      base: ["Vanilla", "Coconut", "Musk"]
    }
  },
  {
    id: 5,
    name: "Leather & Tobacco",
    brand: "Heritage House",
    price: 225,
    rating: 4.8,
    reviews: 289,
    image: "https://images.unsplash.com/photo-1747052881000-a640a4981dd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjQ3MDk4Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Woody",
    gender: "men",
    size: ["50ml", "100ml"],
    description: "A bold and masculine fragrance featuring rich leather and warm tobacco, balanced with sweet vanilla and smoky woods.",
    notes: {
      top: ["Rum", "Cinnamon", "Bergamot"],
      middle: ["Tobacco", "Clary Sage", "Coriander"],
      base: ["Leather", "Vanilla", "Cedarwood"]
    }
  },
  {
    id: 6,
    name: "Azure Dreams",
    brand: "Ocean Breeze",
    price: 165,
    rating: 4.5,
    reviews: 634,
    image: "https://images.unsplash.com/photo-1759848547378-d59542dcb935?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBib3R0bGV8ZW58MXx8fHwxNzY0NzE3Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Fresh",
    gender: "unisex",
    size: ["30ml", "50ml", "100ml"],
    isNew: true,
    description: "Inspired by the Mediterranean coast, this fresh aquatic fragrance evokes the feeling of a summer breeze by the sea.",
    notes: {
      top: ["Sea Salt", "Grapefruit", "Mint"],
      middle: ["Marine Notes", "Jasmine", "Rosemary"],
      base: ["Driftwood", "Amber", "Musk"]
    }
  },
  {
    id: 7,
    name: "Noir Seduction",
    brand: "Maison Laurent",
    price: 210,
    originalPrice: 275,
    rating: 4.9,
    reviews: 456,
    image: "https://images.unsplash.com/photo-1709095458514-573bc6277d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwY29sbGVjdGlvbiUyMGx1eHVyeXxlbnwxfHx8fDE3NjQ3MDY5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Oriental",
    gender: "women",
    size: ["50ml", "100ml"],
    description: "Seductive and mysterious, this oriental fragrance combines exotic spices with rich florals and sensual musks.",
    notes: {
      top: ["Black Currant", "Pear", "Pink Pepper"],
      middle: ["Iris", "Orange Blossom", "Jasmine"],
      base: ["Vanilla", "Patchouli", "Praline"]
    }
  },
  {
    id: 8,
    name: "Imperial Vetiver",
    brand: "Heritage House",
    price: 195,
    rating: 4.7,
    reviews: 367,
    image: "https://images.unsplash.com/photo-1633072437275-ec3344b4b966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmFncmFuY2UlMjBib3R0bGUlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzY0NzYyMDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Woody",
    gender: "men",
    size: ["50ml", "100ml"],
    description: "A refined and elegant fragrance centered around smoky vetiver, enhanced with citrus and warm spices.",
    notes: {
      top: ["Lemon", "Ginger", "Nutmeg"],
      middle: ["Vetiver", "Tobacco", "Sage"],
      base: ["Sandalwood", "Oakmoss", "Amber"]
    }
  }
];
