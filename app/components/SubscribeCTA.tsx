'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function SubscribeCTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity, y }}
      className="py-20 lg:py-28 bg-gradient-to-br from-red-600 to-red-700 text-white overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-6xl mb-6 block">🎬</span>
        <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-6">
          Don&apos;t Miss a Single Story
        </h2>
        <p className="text-lg lg:text-xl text-red-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Subscribe to our YouTube channel for weekly behind-the-scenes content. 
          Watch us grow, fail, learn, and celebrate — raw and unfiltered.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://www.youtube.com/@FoodBrizOfficial?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white text-red-600 font-bold rounded-2xl hover:bg-red-50 transition-all shadow-xl"
          >
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Subscribe Now
          </a>
          <span className="text-red-200 text-sm">It&apos;s free and helps us grow!</span>
        </div>

        {/* Engagement reminders */}
        <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto">
          {[
            { icon: '👍', label: 'Like every video' },
            { icon: '💬', label: 'Comment your thoughts' },
            { icon: '🔔', label: 'Hit the bell icon' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <span className="text-2xl mb-2 block">{item.icon}</span>
              <span className="text-xs text-red-200">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}