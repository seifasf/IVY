'use client';

import { motion } from 'framer-motion';
import { MapPin, Award, Heart, Zap } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Heart,
      title: 'Passion-Driven Design',
      description: 'Every piece is crafted with love and attention to detail, ensuring comfort and style in every stitch.'
    },
    {
      icon: Zap,
      title: 'Innovation First',
      description: 'We push boundaries with crazy strap designs that are both functional and fashion-forward.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest materials make it into our products, guaranteeing durability and comfort.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Happy Customers' },
    { number: '50+', label: 'Designs Created' },
    { number: '3', label: 'Years of Excellence' },
    { number: '100%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="min-h-screen bg-primary-black">
      {/* Hero Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-brand-teal/20 to-brand-blue/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-br from-brand-orange/20 to-brand-red/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.5, 0.2],
              rotate: [0, -180, -360]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-thin text-primary-white mb-8 tracking-tight">
              About Ivy
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-brand-teal to-brand-blue mx-auto rounded-full mb-8"></div>
            <p className="text-xl sm:text-2xl text-primary-white/60 font-light max-w-4xl mx-auto leading-relaxed">
              Born in the heart of Cairo, Egypt, Ivy represents the perfect fusion of Middle Eastern creativity and global fashion trends.
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-black/30 backdrop-blur-3xl rounded-4xl border border-white/10 p-12 mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl sm:text-5xl font-thin text-primary-white mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-primary-white/70 leading-relaxed mb-6">
                  To revolutionize men&apos;s underwear with innovative designs that don&apos;t compromise on comfort. 
                  We believe that young men deserve underwear that&apos;s as bold and confident as they are.
                </p>
                <p className="text-lg text-primary-white/70 leading-relaxed">
                  Every pack tells a story of adventure, style, and the perfect balance between crazy design 
                  and everyday functionality.
                </p>
              </div>
              <div className="relative">
                <div className="relative w-full h-96 bg-gradient-to-br from-brand-teal/20 to-brand-blue/20 rounded-3xl flex items-center justify-center">
                  <div className="text-6xl">🇪🇬</div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-brand-orange/30 to-brand-red/30 rounded-full blur-2xl"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl font-thin text-primary-white mb-6">
              What Makes Us Different
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-brand-teal to-brand-blue mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group bg-black/30 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 hover:border-white/20 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brand-teal/20 to-brand-blue/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-brand-teal" />
                </div>
                <h3 className="text-2xl font-medium text-primary-white mb-4 group-hover:text-brand-teal transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-primary-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-brand-teal/5 via-transparent to-brand-blue/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl font-thin text-primary-white mb-6">
              Our Impact
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-brand-teal to-brand-blue mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-4xl sm:text-5xl font-thin text-primary-white mb-2 group-hover:text-brand-teal transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-primary-white/60 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-black/30 backdrop-blur-3xl rounded-4xl border border-white/10 p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl sm:text-5xl font-thin text-primary-white mb-6">
                  Proudly Egyptian
                </h2>
                <p className="text-lg text-primary-white/70 leading-relaxed mb-8">
                  Based in the vibrant city of Cairo, we draw inspiration from the rich culture, 
                  dynamic energy, and innovative spirit of Egypt. Our designs reflect the perfect 
                  blend of traditional craftsmanship and modern fashion trends.
                </p>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-6 h-6 text-brand-teal" />
                  <span className="text-lg text-primary-white/80">Cairo, Egypt</span>
                </div>
              </div>
              <div className="relative">
                <div className="relative w-full h-80 bg-gradient-to-br from-brand-teal/20 to-brand-blue/20 rounded-3xl flex items-center justify-center">
                  <div className="text-8xl">🏛️</div>
                </div>
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-brand-orange/30 to-brand-red/30 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-brand-teal/30 to-brand-blue/30 rounded-full blur-xl"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl sm:text-6xl font-thin text-primary-white mb-8">
              Join the Ivy Family
            </h2>
            <p className="text-xl text-primary-white/60 mb-12 max-w-2xl mx-auto">
              Experience the perfect blend of style, comfort, and innovation. 
              Your journey to better underwear starts here.
            </p>
            <motion.button
              className="group relative px-16 py-6 bg-white text-black font-medium text-2xl rounded-full overflow-hidden hover:scale-105 hover:-translate-y-1 transition-all duration-500 shadow-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center">
                Shop Now
                <Zap className="ml-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/20 to-brand-blue/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}