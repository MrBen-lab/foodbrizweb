'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-brand-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/10"
          >
            <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
            Building India's Food Network
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            We Don&apos;t Just Sell Food.
            <span className="block bg-gradient-to-r from-brand-400 to-amber-400 bg-clip-text text-transparent">
              We Build Entrepreneurs.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl"
          >
            FoodBriz is a technology-driven food ecosystem that empowers local entrepreneurs 
            to produce authentic regional delicacies while we handle brand, technology, 
            and market access.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-brand-600 to-amber-600 text-white font-bold rounded-2xl hover:from-brand-700 hover:to-amber-700 transition-all shadow-lg shadow-brand-500/25"
            >
              Explore Our Products
            </Link>
            <Link
              href="/become-a-partner"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/20 text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
            >
              Become a Partner
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}