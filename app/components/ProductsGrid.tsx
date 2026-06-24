'use client';

import { Product } from '@/app/types/product';
import ProductCard from './ProductCard';
import { motion, Variants } from 'framer-motion';

interface ProductsGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
  viewAllHref?: string;
  columns?: 3 | 4;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
      duration: 0.5,
    },
  },
};

const titleVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
      duration: 0.6,
    },
  },
};

export default function ProductsGrid({
  products,
  title,
  subtitle,
  showViewAll = false,
  viewAllHref = '/products',
  columns = 4,
}: ProductsGridProps) {
  const gridCols = columns === 3
    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        {(title || subtitle) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={titleVariants}
            className="mb-12 lg:mb-16"
          >
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                {title && (
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {title}
                  </h2>
                )}
                {subtitle && (
                  <p className="mt-3 text-lg text-slate-500 max-w-2xl">
                    {subtitle}
                  </p>
                )}
              </div>
              {showViewAll && (
                <motion.a
                  href={viewAllHref}
                  whileHover={{ x: 4 }}
                  className="group inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 transition-colors"
                >
                  View all products
                  <svg
                    className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </motion.a>
              )}
            </div>
            
            {/* Decorative line */}
            <div className="mt-6 flex items-center gap-4">
              <div className="h-1 w-16 bg-gradient-to-r from-brand-500 to-amber-500 rounded-full" />
              <div className="h-px flex-1 bg-slate-200" />
            </div>
          </motion.div>
        )}

        {/* Products Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-30px' }}
          variants={containerVariants}
          className={`grid ${gridCols} gap-6 lg:gap-8`}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              custom={index}
              viewport={{ once: true }}
            >
              <ProductCard product={product} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {products.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No products found
            </h3>
            <p className="text-slate-500">
              Check back later for new arrivals
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}