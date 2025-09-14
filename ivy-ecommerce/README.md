# Ivy - Young Men's Underwear E-commerce Website

A full-stack e-commerce website for Ivy, a young men's underwear brand based in Cairo, Egypt. Built with Next.js, MongoDB, and featuring innovative "disorderly" product displays with dynamic animations.

## 🚀 Features

### Frontend
- **Dynamic Hero Section**: Floating animations and gradient effects
- **Disorderly Product Showcase**: Unique parallax scrolling and shifting grid layout
- **Mobile-First Design**: Fully responsive with touch-friendly interactions
- **Cart System**: Persistent cart with Zustand state management
- **Smooth Animations**: Framer Motion for fluid user experience
- **Modern UI**: Glass morphism effects and custom color palette

### Backend
- **MongoDB Integration**: NoSQL database with Mongoose ODM
- **RESTful API**: Complete CRUD operations for products
- **TypeScript**: Full type safety throughout the application
- **Environment Configuration**: Secure environment variable management

### Pages
- **Homepage**: Hero section + product showcase
- **Cart Page**: Shopping cart with quantity controls
- **About Us**: Brand story and mission
- **Contact**: Customer support form

## 🎨 Design Philosophy

Ivy represents the perfect fusion of "crazy creativity" and "clean functionality". The website features:

- **Disorderly Layout**: Products move at different speeds and directions during scroll
- **Pack System**: Each product pack contains two complementary designs
- **Vibrant Colors**: Brand gradient palette with red, teal, blue, and orange
- **Mobile-First**: Optimized for young men aged 18-35

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **State Management**: Zustand
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ivy-ecommerce.git
   cd ivy-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/ivy-ecommerce?retryWrites=true&w=majority
   NEXTAUTH_SECRET=your-nextauth-secret-here
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Set up MongoDB**
   - Create a MongoDB Atlas account
   - Create a new cluster
   - Get your connection string
   - Update the `MONGODB_URI` in `.env.local`

5. **Seed the database** (optional)
   ```bash
   curl -X POST http://localhost:3000/api/seed
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Schema

### Product Schema
```typescript
{
  name: string;
  description: string;
  price: number;
  imageURLs: string[];
  packDetails: {
    design1: { name, description, imageURL };
    design2: { name, description, imageURL };
  };
  sizes: string[];
  colors: string[];
  category: 'sports' | 'work' | 'everyday';
  inStock: boolean;
  featured: boolean;
}
```

## 🎯 API Endpoints

- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product
- `POST /api/seed` - Seed database with sample data

## 📱 Mobile Optimization

The website is built with a mobile-first approach:

- **Touch-friendly interactions**: Large buttons and touch targets
- **Optimized images**: Next.js Image component with automatic optimization
- **Responsive grid**: Adaptive layouts for all screen sizes
- **Performance**: Fast loading times on mobile networks

## 🎨 Customization

### Colors
The brand uses a custom color palette defined in `tailwind.config.js`:

- **Primary**: Black (#0a0a0a), Dark Gray (#1a1a1a), White (#ffffff)
- **Brand**: Red (#ff6b6b), Teal (#4ecdc4), Blue (#45b7d1), Orange (#ee5a24), Green (#26a69a)
- **Glass**: Translucent overlays for modern effects

### Animations
Custom animations are defined in Tailwind config:

- **Float**: Gentle up/down movement
- **Drift**: Complex multi-directional movement
- **Pulse-slow**: Slow breathing effect

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Brand**: Ivy - Young Men's Underwear
- **Location**: Cairo, Egypt
- **Target**: Men aged 18-35

## 📞 Support

For support, email hello@ivy-underwear.com or create an issue in this repository.

---

Built with ❤️ for the modern young man who values both style and comfort.