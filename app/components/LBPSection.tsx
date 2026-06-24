'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { lbpBenefits } from '@/app/lib/about-data';

export default function LBPSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/20 text-brand-400 rounded-full text-sm font-medium mb-6 border border-brand-500/30">
              🤝 Local Business Partners
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-6">
              You Cook.
              <span className="block text-brand-400">We Do the Rest.</span>
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Our Local Business Partners (LBPs) are independent entrepreneurs who produce 
              FoodBriz products in their own kitchens. We provide the recipes, training, 
              packaging, and customers. You bring the passion and local expertise.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Not an employee — independent business owner',
                'Invest in your own setup, earn your own profits',
                'Work from home or a small commercial kitchen',
                'No inventory risk — produce on confirmed orders',
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-brand-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-slate-300">{point}</span>
                </div>
              ))}
            </div>

            <Link
              href="/become-a-partner"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-brand-600 to-amber-600 text-white font-bold rounded-2xl hover:from-brand-700 hover:to-amber-700 transition-all shadow-lg shadow-brand-500/25"
            >
              Apply to Become an LBP
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {lbpBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all"
              >
                <span className="text-3xl mb-3 block">{benefit.icon}</span>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}