'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const stats = [
  { value: '500+', label: 'Happy Customers', suffix: '' },
  { value: '50+', label: 'Products', suffix: '' },
  { value: '4.8', label: 'Average Rating', suffix: '★' },
];

const floatingImages = [
  { emoji: '🥭', label: 'Mango Pickle', delay: 0 },
  { emoji: '🍛', label: 'Biryani', delay: 0.2 },
  { emoji: '🌶️', label: 'Chili Pickle', delay: 0.4 },
  { emoji: '🍱', label: 'Meals', delay: 0.6 },
  { emoji: '🥒', label: 'Mixed Pickle', delay: 0.8 },
  { emoji: '🍚', label: 'Rice Bowls', delay: 1.0 },
];

export default function HeroSection() {
  const [count, setCount] = useState(0);
  const targetCount = 500;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetCount / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetCount) {
        setCount(targetCount);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-orange-50/30 to-amber-50/20 py-20 md:py-32 lg:py-40">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-brand-100/30 to-transparent rounded-full" />
      </div>

      {/* Floating Food Emojis */}
      {floatingImages.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            y: [-10, 10, -10],
            x: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute hidden lg:block text-4xl"
          style={{
            top: `${15 + (i * 12)}%`,
            left: i % 2 === 0 ? `${5 + (i * 3)}%` : 'auto',
            right: i % 2 !== 0 ? `${5 + (i * 3)}%` : 'auto',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-full text-sm font-semibold mb-6 border border-brand-200"
            >
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
              Now Delivering Across India
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
              Authentic Flavors
              <span className="block mt-2 bg-gradient-to-r from-brand-600 via-amber-500 to-brand-600 bg-clip-text text-transparent">
                Freshly Prepared
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg sm:text-xl text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Taste the soul of regional India. Handcrafted pickles, ready-to-eat delicacies, and traditional recipes delivered fresh from our kitchen to your doorstep.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/products"
                className="group relative px-8 py-4 bg-gradient-to-r from-brand-600 to-amber-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand-500/25 hover:shadow-2xl hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Shop Now
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-700 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              <Link
                href="/about"
                className="group px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-2xl font-bold text-lg hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Our Story
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-10 flex items-center gap-6 justify-center lg:justify-start"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full bg-brand-100 border-2 border-white flex items-center justify-center text-xs font-bold text-brand-700">
                  +{count}
                </div>
              </div>
              <div className="text-sm text-slate-600">
                <span className="font-bold text-slate-900">{count}+</span> happy customers trust us
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-brand-100 via-amber-50 to-orange-100 rounded-3xl p-2 shadow-2xl shadow-brand-500/10">
                <div className="bg-white rounded-2xl overflow-hidden aspect-square relative">
                  <img
                    src="/hero-products.jpg"
                    alt="FoodBriz Premium Products"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  {/* Fallback Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-brand-50 to-amber-50">
                    <div className="text-6xl mb-4">🍱</div>
                    <p className="text-slate-600 font-semibold text-lg">Premium Food Products</p>
                    <p className="text-slate-400 text-sm mt-1">Add your hero image here</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                    🌿
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">100% Natural</p>
                    <p className="text-xs text-slate-500">No preservatives</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl">
                    ⚡
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Fast Delivery</p>
                    <p className="text-xs text-slate-500">Pan India shipping</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 -right-12 bg-white rounded-2xl shadow-xl p-3 border border-slate-100"
              >
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400 text-sm">
                    {'★'.repeat(5)}
                  </div>
                  <span className="text-xs font-bold text-slate-700">4.8/5</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-20 lg:mt-28"
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-slate-100 p-8 lg:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-1">
                    {stat.value}
                    <span className="text-brand-500">{stat.suffix}</span>
                  </div>
                  <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                </motion.div>
              ))}
              <div className="col-span-2 md:col-span-1 flex items-center justify-center">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold border border-green-200">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Delivering Now
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}