'use client';

import { Header } from '@/app/components';
import { useCart } from '@/app/context/CartContext';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function CartPage() {
  const { state, removeItem, updateQuantity } = useCart();
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [checkoutHover, setCheckoutHover] = useState(false);

  // Simulate loading for smooth entrance
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.total;
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.05);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping + tax - discount;

  const handleRemove = (id: string) => {
    setRemovingId(id);
    setTimeout(() => {
      removeItem(id);
      setRemovingId(null);
    }, 400);
  };

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "SAVE10"');
      setPromoApplied(false);
    }
  };

  const progressToFreeShipping = Math.min((subtotal / 500) * 100, 100);
  const amountToFreeShipping = Math.max(500 - subtotal, 0);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-orange-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-orange-600 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Shopping Cart</span>
          </nav>

          <div className={`transition-all duration-700 ${isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Shopping Cart</h1>
                <p className="text-gray-500 mt-2 text-lg">{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</p>
              </div>
              {itemCount > 0 && (
                <div className="hidden sm:flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-gray-600">Secure Checkout</span>
                </div>
              )}
            </div>

            {state.items.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 p-16 text-center max-w-2xl mx-auto">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mx-auto">
                    <svg
                      className="h-12 w-12 text-orange-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center animate-bounce">
                    <span className="text-gray-400 text-lg">×</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 text-lg max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Explore our products and find something you love!</p>
                <Link
                  href="/products"
                  className="inline-flex items-center px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold rounded-2xl hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Cart Items */}
                <div className="xl:col-span-8 space-y-6">
                  {/* Free Shipping Progress */}
                  {amountToFreeShipping > 0 ? (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-blue-900">
                          Add ₹{amountToFreeShipping} more for FREE shipping!
                        </span>
                        <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                          {Math.round(progressToFreeShipping)}%
                        </span>
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${progressToFreeShipping}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100 flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-green-900">You've unlocked FREE shipping!</p>
                        <p className="text-xs text-green-700">Your order qualifies for complimentary delivery</p>
                      </div>
                    </div>
                  )}

                  {/* Items List */}
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                      <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        <div className="col-span-6">Product</div>
                        <div className="col-span-3 text-center">Quantity</div>
                        <div className="col-span-3 text-right">Total</div>
                      </div>
                    </div>
                    
                    {state.items.map((item, index) => (
                      <div
                        key={item.id}
                        className={`group relative px-6 py-6 border-b border-gray-50 last:border-b-0 transition-all duration-400 ${
                          removingId === item.id ? 'opacity-0 scale-95 translate-x-8' : 'opacity-100'
                        } hover:bg-gray-50/30`}
                        style={{ transitionDelay: `${index * 50}ms` }}
                      >
                        <div className="grid grid-cols-12 gap-4 items-center">
                          {/* Product Info */}
                          <div className="col-span-6 flex items-center space-x-4">
                            <div className="relative w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden group-hover:shadow-md transition-shadow duration-300">
                              <span className="text-xs text-gray-400 font-medium">IMG</span>
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-bold text-gray-900 truncate group-hover:text-orange-600 transition-colors duration-200">{item.name}</h3>
                              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                              <p className="text-sm font-semibold text-gray-700 mt-1.5">₹{item.price} <span className="text-gray-400 font-normal">/ unit</span></p>
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="col-span-3 flex justify-center">
                            <div className="flex items-center bg-gray-100 rounded-2xl p-1 w-fit shadow-inner">
                              <button
                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                className="w-9 h-9 flex items-center justify-center bg-white rounded-xl text-gray-600 hover:text-orange-600 hover:shadow-md transition-all duration-200 active:scale-95"
                                disabled={item.quantity <= 1}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              <span className="w-12 text-center font-bold text-gray-900 text-sm">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-9 h-9 flex items-center justify-center bg-white rounded-xl text-gray-600 hover:text-orange-600 hover:shadow-md transition-all duration-200 active:scale-95"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>
                          </div>

                          {/* Price & Actions */}
                          <div className="col-span-3 text-right">
                            <p className="text-lg font-bold text-gray-900">₹{item.price * item.quantity}</p>
                            <button
                              onClick={() => handleRemove(item.id)}
                              className="inline-flex items-center mt-2 text-sm text-gray-400 hover:text-red-500 transition-colors duration-200 group/btn"
                            >
                              <svg className="w-4 h-4 mr-1 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Continue Shopping */}
                  <Link
                    href="/products"
                    className="inline-flex items-center text-gray-600 hover:text-orange-600 font-medium transition-colors duration-200 group"
                  >
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-orange-100 transition-colors duration-200">
                      <svg className="w-4 h-4 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </div>
                    Continue Shopping
                  </Link>
                </div>

                {/* Order Summary */}
                <div className="xl:col-span-4">
                  <div className="sticky top-8 space-y-6">
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-5">
                        <h2 className="text-xl font-bold text-white">Order Summary</h2>
                        <p className="text-gray-400 text-sm mt-1">Review your order details</p>
                      </div>

                      <div className="p-6 space-y-6">
                        {/* Promo Code */}
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-2 block">Promo Code</label>
                          <div className="flex space-x-2">
                            <input
                              type="text"
                              value={promoCode}
                              onChange={(e) => {
                                setPromoCode(e.target.value);
                                setPromoError('');
                              }}
                              onKeyPress={(e) => e.key === 'Enter' && handleApplyPromo()}
                              placeholder="Try SAVE10"
                              className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400"
                            />
                            <button
                              onClick={handleApplyPromo}
                              className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-colors active:scale-95"
                            >
                              Apply
                            </button>
                          </div>
                          {promoError && (
                            <p className="text-red-500 text-xs mt-2 flex items-center">
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              {promoError}
                            </p>
                          )}
                          {promoApplied && (
                            <p className="text-green-600 text-xs mt-2 flex items-center font-medium">
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              10% discount applied!
                            </p>
                          )}
                        </div>

                        {/* Cost Breakdown */}
                        <div className="space-y-3 pt-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Subtotal ({itemCount} items)</span>
                            <span className="text-gray-900 font-semibold">₹{subtotal}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Shipping</span>
                            <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                              {shipping === 0 ? 'FREE' : `₹${shipping}`}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Tax (5%)</span>
                            <span className="text-gray-900 font-semibold">₹{tax}</span>
                          </div>
                          {discount > 0 && (
                            <div className="flex justify-between text-sm">
                              <span className="text-green-600 font-medium">Discount (10%)</span>
                              <span className="text-green-600 font-semibold">-₹{discount}</span>
                            </div>
                          )}
                        </div>

                        <div className="border-t border-gray-100 pt-4">
                          <div className="flex justify-between items-end">
                            <div>
                              <span className="text-gray-500 text-sm">Total Amount</span>
                              <p className="text-xs text-gray-400 mt-0.5">Including all taxes</p>
                            </div>
                            <span className="text-3xl font-extrabold text-gray-900">₹{total}</span>
                          </div>
                        </div>

                        {/* Checkout Button */}
                        <Link
                          href="/checkout"
                          onMouseEnter={() => setCheckoutHover(true)}
                          onMouseLeave={() => setCheckoutHover(false)}
                          className="block w-full relative overflow-hidden group"
                        >
                          <div className={`absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 transition-transform duration-500 ${checkoutHover ? 'scale-105' : 'scale-100'}`} />
                          <div className="relative px-6 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-center rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2">
                            <span>Proceed to Checkout</span>
                            <svg 
                              className={`w-5 h-5 transition-transform duration-300 ${checkoutHover ? 'translate-x-1' : ''}`} 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </Link>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-3 pt-2">
                          {[
                            { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', text: 'Secure' },
                            { icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', text: 'Easy Returns' },
                            { icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Best Price' },
                          ].map((badge) => (
                            <div key={badge.text} className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl">
                              <svg className="w-5 h-5 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={badge.icon} />
                              </svg>
                              <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">{badge.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 text-center">We Accept</p>
                      <div className="flex justify-center space-x-4 opacity-60">
                        {['Visa', 'MasterCard', 'UPI', 'PayPal'].map((method) => (
                          <div key={method} className="w-12 h-8 bg-gray-200 rounded-md flex items-center justify-center">
                            <span className="text-[10px] font-bold text-gray-500">{method}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}