'use client';

import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-brand-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-brand-100 to-amber-100 rounded-3xl flex items-center justify-center">
              <span className="text-8xl">🏠</span>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-slate-100">
              <p className="text-3xl font-extrabold text-brand-600">25+</p>
              <p className="text-sm text-slate-500 font-medium">Local Partners</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
              From One Kitchen to a
              <span className="text-brand-600"> Thousand Homes</span>
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                FoodBriz started with a simple belief: the best food comes from home kitchens, 
                not factories. Every region in India has grandmothers and home cooks who make 
                pickles, chutneys, and snacks that no machine can replicate.
              </p>
              <p>
                But these talented cooks lack access to markets, branding, and technology. 
                That&apos;s where FoodBriz comes in. We don&apos;t hire them — we <strong>partner</strong> with them.
              </p>
              <p>
                Our Local Business Partners (LBPs) are independent entrepreneurs who use our 
                standardized recipes, branded packaging, and digital platform to reach customers 
                across India — while keeping the authentic taste alive in every jar.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}