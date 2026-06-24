'use client';

import { Suspense } from 'react';
import { Header } from '@/app/components';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';

// ─── Inner Component (uses useSearchParams) ───────────────────────

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const paymentMethod = searchParams.get('method') || 'unknown';
  const paymentId = searchParams.get('payment_id');

  const [orderId] = useState(`FB-${Date.now().toString(36).toUpperCase()}`);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Order Placed', time: 'Just now', icon: '📝' },
    { label: 'Payment Confirmed', time: 'Just now', icon: '💳' },
    { label: 'Preparing', time: 'In 2-3 hours', icon: '👨‍🍳' },
    { label: 'Out for Delivery', time: 'Tomorrow', icon: '🚚' },
    { label: 'Delivered', time: '2-3 days', icon: '📦' },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= 2) {
          clearInterval(timer);
          return 2;
        }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(timer);
  }, []);

  const getPaymentLabel = () => {
    switch (paymentMethod) {
      case 'razorpay': return 'Razorpay';
      case 'cashfree': return 'Cashfree';
      case 'cod': return 'Cash on Delivery';
      default: return 'Online Payment';
    }
  };

  const getPaymentIcon = () => {
    switch (paymentMethod) {
      case 'razorpay': return '🔷';
      case 'cashfree': return '💰';
      case 'cod': return '💵';
      default: return '💳';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/20 py-12 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, duration: 0.8 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 2 + i * 0.5, opacity: 0 }}
                transition={{ delay: 0.3 + i * 0.2, duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-green-400"
              />
            ))}
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
            Order Confirmed!
          </h1>
          <p className="text-lg text-slate-500 max-w-md mx-auto">
            Thank you for choosing FoodBriz. Your authentic flavors are being prepared with love!
          </p>
        </motion.div>

        {/* Order Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">Order Number</p>
                <p className="text-2xl font-bold text-white tracking-wider">{orderId}</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                <span className="text-lg">{getPaymentIcon()}</span>
                <span className="text-sm font-semibold text-white">{getPaymentLabel()}</span>
              </div>
            </div>
            {paymentId && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-slate-400 text-xs">Payment ID</p>
                <p className="text-sm font-mono text-slate-300 mt-0.5">{paymentId}</p>
              </div>
            )}
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center sm:text-left p-4 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3 mx-auto sm:mx-0">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Estimated Delivery</p>
                <p className="text-lg font-bold text-slate-900">2-3 Days</p>
                <p className="text-xs text-slate-400 mt-1">Pan India Shipping</p>
              </div>

              <div className="text-center sm:text-left p-4 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-3 mx-auto sm:mx-0">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Order Status</p>
                <p className="text-lg font-bold text-green-600">Confirmed</p>
                <p className="text-xs text-slate-400 mt-1">Payment Successful</p>
              </div>

              <div className="text-center sm:text-left p-4 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-3 mx-auto sm:mx-0">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Tracking</p>
                <p className="text-lg font-bold text-slate-900">Active Soon</p>
                <p className="text-xs text-slate-400 mt-1">SMS + Email Updates</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Progress Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-8"
        >
          <h2 className="text-lg font-bold text-slate-900 mb-6">Order Progress</h2>
          <div className="relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-100">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-brand-500 to-green-500 rounded-full"
              />
            </div>
            <div className="relative flex justify-between">
              {steps.map((step, index) => {
                const isActive = index <= currentStep;
                const isCurrent = index === currentStep;
                return (
                  <div key={step.label} className="flex flex-col items-center">
                    <motion.div
                      initial={false}
                      animate={{
                        scale: isCurrent ? 1.2 : 1,
                        backgroundColor: isActive ? '#22c55e' : '#f1f5f9',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-4 ${
                        isActive ? 'border-green-100 shadow-lg shadow-green-500/20' : 'border-white'
                      } relative z-10`}
                    >
                      {isActive && !isCurrent ? (
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <span className={isActive ? 'grayscale-0' : 'grayscale opacity-50'}>{step.icon}</span>
                      )}
                    </motion.div>
                    <p className={`text-xs font-semibold mt-2 text-center ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{step.time}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* What's Next */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-br from-brand-50 to-amber-50 rounded-3xl border border-brand-100 p-8 mb-8"
        >
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span>📋</span>
            What&apos;s Next?
          </h2>
          <div className="space-y-4">
            {[
              { num: '1', text: 'We\'ve sent a confirmation email with your order details', icon: '📧' },
              { num: '2', text: 'Our kitchen team will prepare your order fresh within 2-3 hours', icon: '👨‍🍳' },
              { num: '3', text: 'You\'ll receive an SMS with tracking link once dispatched', icon: '📱' },
              { num: '4', text: 'Sit back and get ready to enjoy authentic flavors!', icon: '😋' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.15 }}
                className="flex items-start gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-brand-100/50"
              >
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <span className="inline-flex items-center justify-center w-6 h-6 bg-brand-500 text-white text-xs font-bold rounded-lg mb-1">
                    {item.num}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/products"
            className="group px-8 py-4 bg-gradient-to-r from-brand-600 to-amber-600 text-white font-bold rounded-2xl text-center hover:from-brand-700 hover:to-amber-700 transition-all duration-300 shadow-lg shadow-brand-500/25 hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            Continue Shopping
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/"
            className="px-8 py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-2xl text-center hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700 transition-all duration-300"
          >
            Back to Home
          </Link>
        </motion.div>

        {/* Contact & Support */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-12 pt-8 border-t border-slate-200 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold mb-4 border border-green-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Need Help? We&apos;re Online
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500">
            <a href="mailto:support@foodbriz.com" className="flex items-center gap-2 hover:text-brand-600 transition-colors group">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-brand-50 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              support@foodbriz.com
            </a>
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-brand-600 transition-colors group">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-brand-50 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              +91 98765 43210
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Page Component with Suspense Wrapper ─────────────────────────

export default function OrderConfirmationPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500 font-medium">Loading order details...</p>
          </div>
        </div>
      }>
        <OrderConfirmationContent />
      </Suspense>
    </>
  );
}