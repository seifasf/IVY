import connectDB from './mongodb';
import Product from '@/models/Product';

const sampleProducts = [
  {
    name: "Ocean Breeze Pack",
    description: "Clean, sporty design with ocean-inspired blue tones. Perfect for active lifestyles and everyday comfort.",
    price: 29.99,
    imageURLs: ["/bluewbg.jpg"],
    packDetails: {
      design1: {
        name: "Deep Blue",
        description: "Bold ocean blue with clean lines",
        imageURL: "/bluewbg.jpg"
      },
      design2: {
        name: "Sky Blue",
        description: "Light, airy blue for comfort",
        imageURL: "/bluewbg.jpg"
      }
    },
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Navy", "Sky Blue"],
    category: "sports",
    inStock: true,
    featured: true
  },
  {
    name: "Sunset Glow Pack",
    description: "Vibrant pink tones that bring energy and confidence. Designed for the bold and adventurous.",
    price: 32.99,
    imageURLs: ["/pinkwbg.jpg"],
    packDetails: {
      design1: {
        name: "Hot Pink",
        description: "Bold pink with sporty appeal",
        imageURL: "/pinkwbg.jpg"
      },
      design2: {
        name: "Rose Pink",
        description: "Elegant rose tones for style",
        imageURL: "/pinkwbg.jpg"
      }
    },
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Rose", "Coral"],
    category: "everyday",
    inStock: true,
    featured: true
  },
  {
    name: "Midnight Elite Pack",
    description: "Sophisticated black design for professional settings. Premium comfort meets business elegance.",
    price: 35.99,
    imageURLs: ["/bluewbg.jpg"],
    packDetails: {
      design1: {
        name: "Classic Black",
        description: "Timeless black for professional wear",
        imageURL: "/bluewbg.jpg"
      },
      design2: {
        name: "Charcoal Gray",
        description: "Modern gray with subtle texture",
        imageURL: "/bluewbg.jpg"
      }
    },
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Charcoal", "Dark Gray"],
    category: "professional",
    inStock: true,
    featured: false
  },
  {
    name: "Tropical Vibes Pack",
    description: "Bright, energetic colors inspired by tropical paradise. Perfect for summer adventures.",
    price: 28.99,
    imageURLs: ["/pinkwbg.jpg"],
    packDetails: {
      design1: {
        name: "Tropical Green",
        description: "Vibrant green with tropical patterns",
        imageURL: "/pinkwbg.jpg"
      },
      design2: {
        name: "Sunset Orange",
        description: "Warm orange with sunset vibes",
        imageURL: "/pinkwbg.jpg"
      }
    },
    sizes: ["S", "M", "L", "XL"],
    colors: ["Green", "Orange", "Yellow"],
    category: "sports",
    inStock: true,
    featured: false
  },
  {
    name: "Arctic Chill Pack",
    description: "Cool, refreshing colors inspired by icy landscapes. Clean and minimalist design.",
    price: 31.99,
    imageURLs: ["/bluewbg.jpg"],
    packDetails: {
      design1: {
        name: "Ice Blue",
        description: "Cool blue with frosty appeal",
        imageURL: "/bluewbg.jpg"
      },
      design2: {
        name: "Snow White",
        description: "Pure white with subtle texture",
        imageURL: "/bluewbg.jpg"
      }
    },
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Light Blue", "Silver"],
    category: "everyday",
    inStock: true,
    featured: false
  },
  {
    name: "Urban Explorer Pack",
    description: "Perfect for the modern city dweller who values both style and comfort. Features innovative strap designs.",
    price: 33.99,
    imageURLs: ["/bluewbg.jpg"],
    packDetails: {
      design1: {
        name: "Street Edge",
        description: "Bold geometric patterns with clean lines",
        imageURL: "/bluewbg.jpg"
      },
      design2: {
        name: "Urban Flow",
        description: "Subtle textures with modern appeal",
        imageURL: "/bluewbg.jpg"
      }
    },
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Charcoal"],
    category: "everyday",
    inStock: true,
    featured: true
  }
];

export async function seedDatabase() {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    
    // Insert sample products
    await Product.insertMany(sampleProducts);
    
    console.log('Database seeded successfully with sample products');
    return { success: true, count: sampleProducts.length };
  } catch (error) {
    console.error('Error seeding database:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}