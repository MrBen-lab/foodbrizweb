'use client';

import { motion } from 'framer-motion';

export default function MissionVision() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 text-9xl font-extrabold text-slate-50 select-none">01</div>
            <div className="relative">
              <span className="text-4xl mb-4 block">👁️</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To become India&apos;s most trusted food-tech brand that preserves authentic 
                regional flavors while creating thousands of local entrepreneurs. We envision 
                a network where every district has a FoodBriz partner, every home has access 
                to traditional taste, and every farmer gets fair value.
              </p>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 text-9xl font-extrabold text-slate-50 select-none">02</div>
            <div className="relative">
              <span className="text-4xl mb-4 block">🎯</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To provide customers with fresh, hygienic, and flavorful food products while 
                building a scalable ecosystem that empowers local producers. We train, equip, 
                and partner with independent entrepreneurs — giving them recipes, packaging, 
                technology, and market access — so they can build dignified businesses from 
                their own kitchens.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Goal Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 p-8 lg:p-12 bg-gradient-to-br from-brand-50 to-amber-50 rounded-3xl border border-brand-100"
        >
          <div className="flex items-start gap-6">
            <span className="text-5xl flex-shrink-0">🚀</span>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Ultimate Goal</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Transform FoodBriz into a <strong>platform-first food ecosystem</strong> that connects 
                producers, partners, and consumers through technology. From a single kitchen to 
                a national network — and eventually, a global brand exporting authentic Indian 
                flavors while importing the world&apos;s finest ingredients back to India.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}