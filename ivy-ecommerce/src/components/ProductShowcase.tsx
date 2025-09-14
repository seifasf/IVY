'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye, Star, Zap, Shield } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

const products = [
  {
    id: '1',
    name: 'Ocean Breeze Pack',
    description: 'Premium comfort meets ocean-inspired design. Perfect for everyday wear with unmatched softness.',
    price: 29.99,
    originalPrice: 39.99,
    imageURL: '/bluewbg.jpg',
    colors: ['#4A90E2', '#7ED321', '#F5A623'],
    rating: 4.9,
    reviews: 124,
    badge: 'Best Seller',
    inStock: true,
    features: ['Moisture Wicking', 'Anti-Bacterial', 'Quick Dry'],
  },
  {
    id: '2',
    name: 'Midnight Black Pack',
    description: 'Sleek and sophisticated. The ultimate in comfort and style for the modern man.',
    price: 34.99,
    originalPrice: null,
    imageURL: '/pinkwbg.jpg',
    colors: ['#000000', '#333333', '#666666'],
    rating: 4.8,
    reviews: 98,
    badge: 'New',
    inStock: true,
    features: ['Premium Cotton', 'Seamless Design', 'All Day Comfort'],
  },
  {
    id: '3',
    name: 'Forest Green Pack',
    description: 'Nature-inspired comfort. Fresh, clean, and incredibly soft for all-day wear.',
    price: 32.99,
    originalPrice: 42.99,
    imageURL: '/bluewbg.jpg',
    colors: ['#2ECC71', '#27AE60', '#1E8449'],
    rating: 4.7,
    reviews: 156,
    badge: 'Eco-Friendly',
    inStock: true,
    features: ['Organic Cotton', 'Sustainable', 'Biodegradable'],
  },
  {
    id: '4',
    name: 'Sunset Orange Pack',
    description: 'Bold and vibrant. Stand out with this eye-catching design that doesn\'t compromise on comfort.',
    price: 31.99,
    originalPrice: null,
    imageURL: '/pinkwbg.jpg',
    colors: ['#FF6B35', '#FF8E53', '#FFB366'],
    rating: 4.6,
    reviews: 87,
    badge: 'Limited',
    inStock: false,
    features: ['Bold Design', 'Premium Fit', 'Unique Style'],
  },
];

const stats = [
  { number: '10K+', label: 'Happy Customers' },
  { number: '50K+', label: 'Products Sold' },
  { number: '4.9', label: 'Average Rating' },
  { number: '99%', label: 'Satisfaction Rate' },
];

export default function ProductShowcase() {
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const { addItem } = useCartStore();

  const handleAddToCart = (product: typeof products[0]) => {
    const selectedColor = selectedColors[product.id] || product.colors[0];
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageURL: product.imageURL,
      size: 'M',
      color: selectedColor,
    });
  };

  const handleColorSelect = (productId: string, color: string) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: color
    }));
  };

  return (
    <section id="products" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-20 w-40 h-40 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Premium Collection
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our carefully curated selection of premium underwear designed for comfort, style, and durability. 
            Each pack contains two complementary designs.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <Image
                  src={product.imageURL}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
                    product.badge === 'Best Seller' ? 'bg-green-500 text-white' :
                    product.badge === 'New' ? 'bg-blue-500 text-white' :
                    product.badge === 'Eco-Friendly' ? 'bg-green-600 text-white' :
                    product.badge === 'Limited' ? 'bg-orange-500 text-white' : 'bg-gray-500 text-white'
                  }`}>
                    {product.badge}
                  </span>
                </div>

                {/* Quick Actions */}
                <div className={`absolute top-4 right-4 flex flex-col space-y-2 transition-all duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}>
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200">
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                {/* Out of Stock Overlay */}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-2 rounded-full font-semibold shadow-lg">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.slice(0, 2).map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Color Options */}
                <div className="mb-4">
                  <div className="flex space-x-2">
                    {product.colors.map((color, colorIndex) => (
                      <button
                        key={colorIndex}
                        onClick={() => handleColorSelect(product.id, color)}
                        className={`w-6 h-6 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                          selectedColors[product.id] === color
                            ? 'border-gray-900 scale-110 shadow-lg'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Price and Add to Cart */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      product.inStock
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {product.inStock ? (
                      <div className="flex items-center">
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        Add to Cart
                      </div>
                    ) : (
                      'Out of Stock'
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <Shield className="w-16 h-16 mx-auto mb-6 text-white/80" />
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Experience Premium Comfort?
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust IVY for their everyday comfort. 
              Free shipping on orders over $50.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
              Shop All Products
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}