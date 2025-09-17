# 🚀 IVY E-commerce Quick Start Guide

## 📋 Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (free tier available)

## 🗄️ Database Setup

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Sign up for a free account
3. Create a new cluster (choose the free M0 tier)
4. Create a database user with read/write permissions
5. Whitelist your IP address (or use 0.0.0.0/0 for development)

### 2. Get Connection String
1. In your MongoDB Atlas dashboard, click "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with `ivy-ecommerce`

Example connection string:
```
mongodb+srv://username:password@cluster.mongodb.net/ivy-ecommerce?retryWrites=true&w=majority
```

## ⚙️ Environment Setup

### 1. Create Environment File
Create `.env.local` in the project root:

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ivy-ecommerce?retryWrites=true&w=majority

# JWT Secret (generate a random string)
JWT_SECRET=your-super-secret-jwt-key-here

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-here
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Test Database Connection
```bash
npm run test-db
```

### 4. Setup Admin User
```bash
npm run setup-admin
```

## 🚀 Start the Application

### 1. Start Development Server
```bash
npm run dev
```

### 2. Access the Application
- **Main Website**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login

### 3. Admin Credentials
- **Username**: `ivyeg`
- **Password**: `1234`

### 4. Seed Initial Data
Visit: http://localhost:3000/api/admin/seed

This will create:
- Sample products with sizes and pricing
- Sample discount codes
- Initial admin user (if not already created)

## 🎯 Admin Features

### Product Management
- ✅ Add new products with custom sizes and pricing
- ✅ Upload product images (hero and gallery)
- ✅ Set product categories and features
- ✅ Manage stock status and featured products

### Order Tracking
- ✅ View all customer orders
- ✅ Track order status and payment status
- ✅ See customer information and order details

### Discount Codes
- ✅ Create discount codes with percentage discounts
- ✅ Set usage limits and validity periods
- ✅ Track usage statistics

## 🔧 Troubleshooting

### Database Connection Issues
1. Check your MongoDB Atlas cluster is running
2. Verify your connection string is correct
3. Ensure your IP is whitelisted
4. Check username/password are correct

### Admin Login Issues
1. Make sure you've run `npm run setup-admin`
2. Check the admin user was created successfully
3. Verify JWT_SECRET is set in .env.local

### Build Issues
1. Run `npm install` to ensure all dependencies are installed
2. Check for TypeScript errors: `npm run lint`
3. Verify all environment variables are set

## 📱 Production Deployment

### 1. Environment Variables
Set these in your production environment:
- `MONGODB_URI` - Your production MongoDB connection string
- `JWT_SECRET` - A strong, random secret key
- `NEXTAUTH_URL` - Your production domain
- `NEXTAUTH_SECRET` - A strong, random secret

### 2. Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### 3. Initialize Production Database
1. Visit your production URL + `/api/admin/seed`
2. Login to admin dashboard
3. Add your products and discount codes

## 🎨 Customization

### Adding New Product Categories
1. Update the Product model in `src/models/Product.ts`
2. Update the category enum
3. Add new categories to the admin interface

### Customizing Admin Interface
- Edit `src/app/admin/dashboard/page.tsx`
- Modify the dashboard layout and features
- Add new admin functionality as needed

### Styling Changes
- Update `src/app/globals.css` for global styles
- Modify `tailwind.config.js` for theme customization
- Edit component styles in individual files

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB Atlas cluster is accessible
4. Check the browser network tab for API errors

## 🎉 You're Ready!

Your IVY e-commerce admin system is now ready to use! You can:
- Add products with custom sizes and pricing
- Track customer orders
- Create discount codes
- Manage your inventory

Happy selling! 🛍️
