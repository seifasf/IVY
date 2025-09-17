# IVY Admin Setup Guide

## Database Setup

### 1. MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Create a database named `ivy-ecommerce`
4. Get your connection string from the "Connect" section
5. Replace `<password>` with your actual password

### 2. Environment Variables
Create a `.env.local` file in the root directory with:

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ivy-ecommerce?retryWrites=true&w=majority

# JWT Secret for admin authentication
JWT_SECRET=your-super-secret-jwt-key-here

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-here
```

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Seed Database
Visit: `http://localhost:3000/api/admin/seed`

This will create:
- Admin user (username: `ivyeg`, password: `seifayman`)
- Sample products with new structure
- Sample discount codes

## Admin Access

### Login Credentials
- **URL**: `http://localhost:3000/admin/login`
- **Username**: `ivyeg`
- **Password**: `1234`

### Admin Features
- **Product Management**: Add, edit, delete products with sizes and pricing
- **Order Tracking**: View and manage customer orders
- **Discount Codes**: Create and manage discount codes with percentages
- **Image Management**: Upload and manage product images

## Database Schema

### Products
- `name`: Product name
- `description`: Product description
- `basePrice`: Base price for the product
- `sizes`: Array of size objects with individual pricing
- `imageURLs`: Array of product images
- `heroImage`: Main image for hero section
- `packDetails`: Design details for pack
- `colors`: Available colors
- `category`: Product category (sports, work, everyday)
- `inStock`: Stock status
- `featured`: Featured product flag
- `adminCreated`: Admin-created flag

### Orders
- `customerInfo`: Customer details
- `items`: Order items with quantities and pricing
- `totalAmount`: Total order amount
- `status`: Order status (pending, processing, shipped, delivered, cancelled)
- `paymentStatus`: Payment status

### Discount Codes
- `code`: Discount code
- `description`: Code description
- `percentage`: Discount percentage
- `isActive`: Active status
- `usageLimit`: Usage limit (optional)
- `usedCount`: Number of times used
- `validFrom`: Valid from date
- `validUntil`: Valid until date

## API Endpoints

### Admin Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/verify` - Verify admin token

### Admin Management
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Create product
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/discount-codes` - Get all discount codes
- `POST /api/admin/discount-codes` - Create discount code
- `POST /api/admin/seed` - Seed database

## Production Deployment

1. Set up MongoDB Atlas production cluster
2. Update environment variables with production values
3. Deploy to Vercel, Netlify, or your preferred platform
4. Ensure all environment variables are set in production
5. Run the seed endpoint to initialize the database

## Security Notes

- Change default admin credentials in production
- Use strong JWT secrets
- Enable MongoDB Atlas IP whitelisting
- Use HTTPS in production
- Regularly backup your database
