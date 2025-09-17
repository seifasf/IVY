// Admin setup script
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster.mongodb.net/ivy-ecommerce?retryWrites=true&w=majority';

// Admin Schema
const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  lastLogin: Date
}, { timestamps: true });

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

async function setupAdmin() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB!');

    // Check if admin exists
    const existingAdmin = await Admin.findOne({ username: 'ivyeg' });
    if (existingAdmin) {
      console.log('👤 Admin user already exists');
      console.log('Username: ivyeg');
      console.log('Password: seifayman');
    } else {
      // Create admin user
      console.log('👤 Creating admin user...');
      const hashedPassword = await bcrypt.hash('seifayman', 10);
      
      const admin = new Admin({
        username: 'ivyeg',
        password: hashedPassword,
        isActive: true
      });

      await admin.save();
      console.log('✅ Admin user created successfully!');
      console.log('Username: ivyeg');
      console.log('Password: seifayman');
    }

    console.log('\n🎉 Setup completed!');
    console.log('📝 Next steps:');
    console.log('1. Start your Next.js server: npm run dev');
    console.log('2. Visit: http://localhost:3000/admin/login');
    console.log('3. Login with: ivyeg / seifayman');
    console.log('4. Seed initial data: http://localhost:3000/api/admin/seed');

    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    console.log('\n🔧 Please check your MongoDB connection string in .env.local');
  }
}

setupAdmin();
