import connectDB from './mongodb';
import Admin from '@/models/Admin';
import Product from '@/models/Product';
import DiscountCode from '@/models/DiscountCode';
import bcrypt from 'bcryptjs';

export async function seedAdmin() {
  try {
    await connectDB();
    
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username: 'ivyeg' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      return { success: true, message: 'Admin user already exists' };
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('1234', 10);
    const admin = new Admin({
      username: 'ivyeg',
      password: hashedPassword,
      isActive: true
    });

    await admin.save();
    console.log('Admin user created successfully');
    return { success: true, message: 'Admin user created successfully' };
  } catch (error) {
    console.error('Error seeding admin:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function seedInitialData() {
  try {
    await connectDB();
    
    // Clear existing data
    await Product.deleteMany({});
    await DiscountCode.deleteMany({});

    // Create sample products with new structure
    const sampleProducts = [
      {
        name: "Ocean Breeze Pack",
        description: "Clean, sporty design with ocean-inspired blue tones. Perfect for active lifestyles and everyday comfort.",
        basePrice: 29.99,
        sizes: [
          { size: 'S', price: 27.99 },
          { size: 'M', price: 29.99 },
          { size: 'L', price: 31.99 },
          { size: 'XL', price: 33.99 }
        ],
        imageURLs: ["/bluewbg.jpg"],
        heroImage: "/bluewbg.jpg",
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
        colors: ["Blue", "Navy", "Sky Blue"],
        category: "sports",
        inStock: true,
        featured: true,
        adminCreated: false
      },
      {
        name: "Sunset Glow Pack",
        description: "Vibrant pink tones that bring energy and confidence. Designed for the bold and adventurous.",
        basePrice: 32.99,
        sizes: [
          { size: 'S', price: 30.99 },
          { size: 'M', price: 32.99 },
          { size: 'L', price: 34.99 },
          { size: 'XL', price: 36.99 }
        ],
        imageURLs: ["/pinkwbg.jpg"],
        heroImage: "/pinkwbg.jpg",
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
        colors: ["Pink", "Rose", "Coral"],
        category: "everyday",
        inStock: true,
        featured: true,
        adminCreated: false
      },
      {
        name: "Midnight Elite Pack",
        description: "Sophisticated black design for professional settings. Premium comfort meets business elegance.",
        basePrice: 35.99,
        sizes: [
          { size: 'S', price: 33.99 },
          { size: 'M', price: 35.99 },
          { size: 'L', price: 37.99 },
          { size: 'XL', price: 39.99 }
        ],
        imageURLs: ["/bluewbg.jpg"],
        heroImage: "/bluewbg.jpg",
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
        colors: ["Black", "Charcoal", "Dark Gray"],
        category: "work",
        inStock: true,
        featured: false,
        adminCreated: false
      }
    ];

    // Insert sample products
    await Product.insertMany(sampleProducts);

    // Create sample discount codes
    const sampleDiscountCodes = [
      {
        code: "WELCOME10",
        description: "Welcome discount for new customers",
        percentage: 10,
        isActive: true,
        usageLimit: 100,
        usedCount: 0,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
      },
      {
        code: "SUMMER20",
        description: "Summer sale discount",
        percentage: 20,
        isActive: true,
        usageLimit: 50,
        usedCount: 0,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) // 60 days from now
      },
      {
        code: "VIP15",
        description: "VIP customer discount",
        percentage: 15,
        isActive: true,
        usageLimit: 25,
        usedCount: 0,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days from now
      }
    ];

    // Insert sample discount codes
    await DiscountCode.insertMany(sampleDiscountCodes);

    console.log('Initial data seeded successfully');
    return { success: true, message: 'Initial data seeded successfully' };
  } catch (error) {
    console.error('Error seeding initial data:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
