'use client';

import { Header } from '@/app/components';
import { useCart } from '@/app/context/CartContext';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

type PaymentMethod = 'razorpay' | 'cashfree' | 'cod';
type CheckoutStep = 'shipping' | 'payment' | 'review';

export default function CheckoutPage() {
  const router = useRouter();
  const { state, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay');
  const [shippingDetails, setShippingDetails] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.total;
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  const validateShipping = () => {
    const newErrors: Partial<Record<keyof ShippingDetails, string>> = {};
    if (!shippingDetails.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!shippingDetails.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingDetails.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!shippingDetails.phone.trim() || !/^\d{10}$/.test(shippingDetails.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Valid 10-digit phone required';
    }
    if (!shippingDetails.address.trim()) newErrors.address = 'Address is required';
    if (!shippingDetails.city.trim()) newErrors.city = 'City is required';
    if (!shippingDetails.state.trim()) newErrors.state = 'State is required';
    if (!shippingDetails.zipCode.trim() || !/^\d{6}$/.test(shippingDetails.zipCode)) {
      newErrors.zipCode = 'Valid 6-digit PIN required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateShipping()) return;
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate API call to create order
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (paymentMethod === 'razorpay') {
      // Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: total * 100,
        currency: 'INR',
        name: 'Your Store',
        description: `Order #${Date.now()}`,
        prefill: {
          name: shippingDetails.fullName,
          email: shippingDetails.email,
          contact: shippingDetails.phone,
        },
        theme: { color: '#ea580c' },
        handler: function (response: any) {
          clearCart();
          router.push(`/order-confirmation?payment_id=${response.razorpay_payment_id}&method=razorpay`);
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          }
        }
      };
      
      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else if (paymentMethod === 'cashfree') {
      // Initialize Cashfree
      // const cashfree = await loadCashfree();
      // await cashfree.checkout({...});
      clearCart();
      router.push('/order-confirmation?method=cashfree');
    } else {
      // COD
      clearCart();
      router.push('/order-confirmation?method=cod');
    }
  };

  const steps: { id: CheckoutStep; label: string; icon: string }[] = [
    { id: 'shipping', label: 'Shipping', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
    { id: 'payment', label: 'Payment', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { id: 'review', label: 'Review', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
  ];

  const paymentOptions: { id: PaymentMethod; label: string; description: string; icon: string; badge?: string }[] = [
    { 
      id: 'razorpay', 
      label: 'Razorpay', 
      description: 'Cards, UPI, NetBanking, Wallets',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
      badge: 'Recommended'
    },
    { 
      id: 'cashfree', 
      label: 'Cashfree Payments', 
      description: 'UPI, Cards, EMI, PayLater',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    { 
      id: 'cod', 
      label: 'Cash on Delivery', 
      description: 'Pay when you receive',
      icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z',
    },
  ];

  if (state.items.length === 0 && !isProcessing) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50 flex items-center justify-center px-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 p-12 text-center max-w-md w-full">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="h-10 w-10 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Add some items before checking out</p>
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold rounded-2xl hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-orange-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/cart" className="hover:text-orange-600 transition-colors">Cart</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </nav>

          <div className={`transition-all duration-700 ${isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Checkout</h1>
              <p className="text-gray-500 mt-2 text-lg">Complete your purchase securely</p>
            </div>

            {/* Steps Indicator */}
            <div className="mb-10">
              <div className="flex items-center justify-between max-w-2xl">
                {steps.map((s, idx) => {
                  const isActive = step === s.id;
                  const isCompleted = steps.findIndex(x => x.id === step) > idx;
                  
                  return (
                    <div key={s.id} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center">
                        <div className={`
                          w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300
                          ${isActive ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25 scale-110' : 
                            isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}
                        `}>
                          {isCompleted ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
                            </svg>
                          )}
                        </div>
                        <span className={`mt-2 text-sm font-semibold transition-colors ${isActive ? 'text-orange-600' : isCompleted ? 'text-green-600' : 'text-gray-400'}`}>
                          {s.label}
                        </span>
                      </div>
                      {idx < steps.length - 1 && (
                        <div className="flex-1 mx-4 h-1 rounded-full bg-gray-200 relative overflow-hidden">
                          <div className={`
                            absolute inset-y-0 left-0 rounded-full transition-all duration-500
                            ${isCompleted ? 'w-full bg-green-500' : isActive ? 'w-1/2 bg-gradient-to-r from-orange-400 to-orange-500' : 'w-0'}
                          `} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* Main Content */}
              <div className="xl:col-span-8">
                {step === 'shipping' && (
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                      <h2 className="text-xl font-bold text-gray-900">Shipping Address</h2>
                      <p className="text-gray-500 text-sm mt-1">Enter your delivery details</p>
                    </div>
                    <form onSubmit={handleShippingSubmit} className="p-8 space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            value={shippingDetails.fullName}
                            onChange={(e) => {
                              setShippingDetails({ ...shippingDetails, fullName: e.target.value });
                              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                            }}
                            className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400 ${errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          />
                          {errors.fullName && <p className="text-red-500 text-xs mt-1.5">{errors.fullName}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                          <input
                            type="email"
                            placeholder="john@example.com"
                            value={shippingDetails.email}
                            onChange={(e) => {
                              setShippingDetails({ ...shippingDetails, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: undefined });
                            }}
                            className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400 ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          />
                          {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">+91</span>
                          <input
                            type="tel"
                            placeholder="9876543210"
                            value={shippingDetails.phone}
                            onChange={(e) => {
                              setShippingDetails({ ...shippingDetails, phone: e.target.value });
                              if (errors.phone) setErrors({ ...errors, phone: undefined });
                            }}
                            className={`w-full pl-12 pr-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400 ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          />
                        </div>
                        {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Address</label>
                        <textarea
                          placeholder="Flat no, Building, Street, Area..."
                          rows={3}
                          value={shippingDetails.address}
                          onChange={(e) => {
                            setShippingDetails({ ...shippingDetails, address: e.target.value });
                            if (errors.address) setErrors({ ...errors, address: undefined });
                          }}
                          className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400 resize-none ${errors.address ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                        />
                        {errors.address && <p className="text-red-500 text-xs mt-1.5">{errors.address}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">City</label>
                          <input
                            type="text"
                            placeholder="Mumbai"
                            value={shippingDetails.city}
                            onChange={(e) => {
                              setShippingDetails({ ...shippingDetails, city: e.target.value });
                              if (errors.city) setErrors({ ...errors, city: undefined });
                            }}
                            className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400 ${errors.city ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          />
                          {errors.city && <p className="text-red-500 text-xs mt-1.5">{errors.city}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">State</label>
                          <select
                            value={shippingDetails.state}
                            onChange={(e) => {
                              setShippingDetails({ ...shippingDetails, state: e.target.value });
                              if (errors.state) setErrors({ ...errors, state: undefined });
                            }}
                            className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all ${errors.state ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          >
                            <option value="">Select State</option>
                            {['Maharashtra', 'Karnataka', 'Delhi', 'Tamil Nadu', 'Telangana', 'Gujarat', 'West Bengal', 'Rajasthan', 'Uttar Pradesh', 'Kerala'].map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {errors.state && <p className="text-red-500 text-xs mt-1.5">{errors.state}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">PIN Code</label>
                          <input
                            type="text"
                            placeholder="400001"
                            maxLength={6}
                            value={shippingDetails.zipCode}
                            onChange={(e) => {
                              setShippingDetails({ ...shippingDetails, zipCode: e.target.value });
                              if (errors.zipCode) setErrors({ ...errors, zipCode: undefined });
                            }}
                            className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-gray-400 ${errors.zipCode ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          />
                          {errors.zipCode && <p className="text-red-500 text-xs mt-1.5">{errors.zipCode}</p>}
                        </div>
                      </div>

                      <div className="pt-4">
                        <button
                          type="submit"
                          className="w-full px-6 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-2xl hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                        >
                          <span>Continue to Payment</span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {step === 'payment' && (
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                      <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
                      <p className="text-gray-500 text-sm mt-1">Choose how you want to pay</p>
                    </div>
                    
                    <form onSubmit={handlePaymentSubmit} className="p-8 space-y-4">
                      {paymentOptions.map((option) => (
                        <label
                          key={option.id}
                          className={`
                            relative flex items-center p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300
                            ${paymentMethod === option.id 
                              ? 'border-orange-500 bg-orange-50/50 shadow-md' 
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
                          `}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={option.id}
                            checked={paymentMethod === option.id}
                            onChange={() => setPaymentMethod(option.id)}
                            className="sr-only"
                          />
                          <div className={`
                            w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 transition-colors
                            ${paymentMethod === option.id ? 'border-orange-500' : 'border-gray-300'}
                          `}>
                            {paymentMethod === option.id && (
                              <div className="w-3 h-3 bg-orange-500 rounded-full animate-in zoom-in duration-200" />
                            )}
                          </div>
                          
                          <div className={`
                            w-12 h-12 rounded-xl flex items-center justify-center mr-4
                            ${paymentMethod === option.id ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-500'}
                          `}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={option.icon} />
                            </svg>
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-gray-900">{option.label}</span>
                              {option.badge && (
                                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                  {option.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 mt-0.5">{option.description}</p>
                          </div>

                          {paymentMethod === option.id && (
                            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </label>
                      ))}

                      {/* Card Details (shown for Razorpay/Cashfree demo) */}
                      {(paymentMethod === 'razorpay' || paymentMethod === 'cashfree') && (
                        <div className="mt-6 p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-4 animate-in slide-in-from-top-2 duration-300">
                          <h3 className="font-semibold text-gray-900 text-sm">Card Details (Demo)</h3>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1.5">Card Number</label>
                            <input
                              type="text"
                              placeholder="4111 1111 1111 1111"
                              maxLength={19}
                              value={cardDetails.number}
                              onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 placeholder:text-gray-400"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1.5">Expiry</label>
                              <input
                                type="text"
                                placeholder="MM/YY"
                                maxLength={5}
                                value={cardDetails.expiry}
                                onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 placeholder:text-gray-400"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1.5">CVV</label>
                              <input
                                type="text"
                                placeholder="123"
                                maxLength={3}
                                value={cardDetails.cvv}
                                onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 placeholder:text-gray-400"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex space-x-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setStep('shipping')}
                          className="px-6 py-4 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 px-6 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-2xl hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                        >
                          <span>Review Order</span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {step === 'review' && (
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                      <h2 className="text-xl font-bold text-gray-900">Review Your Order</h2>
                      <p className="text-gray-500 text-sm mt-1">Verify your details before placing</p>
                    </div>
                    
                    <div className="p-8 space-y-8">
                      {/* Shipping Summary */}
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">Shipping Address</h3>
                          <div className="mt-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <p className="text-gray-700 font-medium">{shippingDetails.fullName}</p>
                            <p className="text-gray-600 text-sm mt-1">{shippingDetails.address}</p>
                            <p className="text-gray-600 text-sm">{shippingDetails.city}, {shippingDetails.state} {shippingDetails.zipCode}</p>
                            <p className="text-gray-600 text-sm mt-1">+91 {shippingDetails.phone}</p>
                            <p className="text-gray-600 text-sm">{shippingDetails.email}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setStep('shipping')}
                          className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                        >
                          Edit
                        </button>
                      </div>

                      {/* Payment Summary */}
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">Payment Method</h3>
                          <div className="mt-2 p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={paymentOptions.find(p => p.id === paymentMethod)?.icon || ''} />
                                </svg>
                              </div>
                              <span className="font-medium text-gray-700">
                                {paymentOptions.find(p => p.id === paymentMethod)?.label}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500">
                              {paymentMethod === 'cod' ? 'Pay on delivery' : 'Online payment'}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => setStep('payment')}
                          className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                        >
                          Edit
                        </button>
                      </div>

                      {/* Items Summary */}
                      <div>
                        <h3 className="font-bold text-gray-900 mb-4">Order Items ({itemCount})</h3>
                        <div className="space-y-3">
                          {state.items.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                              <div className="flex items-center space-x-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                                  <span className="text-xs text-gray-400 font-medium">IMG</span>
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900">{item.name}</p>
                                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                              </div>
                              <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setStep('payment')}
                          className="px-6 py-4 border-2 border-gray-200 text-gray-700 font-semibold rounded-2xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                        >
                          Back
                        </button>
                        <button
                          onClick={handlePlaceOrder}
                          disabled={isProcessing}
                          className="flex-1 px-6 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-2xl hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center space-x-2"
                        >
                          {isProcessing ? (
                            <>
                              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              <span>Processing...</span>
                            </>
                          ) : (
                            <>
                              <span>Place Order • ₹{total}</span>
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Summary Sidebar */}
              <div className="xl:col-span-4">
                <div className="sticky top-8 space-y-6">
                  <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-5">
                      <h3 className="font-bold text-white text-lg">Order Summary</h3>
                      <p className="text-gray-400 text-sm mt-1">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
                    </div>
                    
                    <div className="p-6">
                      <div className="max-h-64 overflow-y-auto space-y-3 mb-6 pr-2 custom-scrollbar">
                        {state.items.map((item) => (
                          <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                            <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-[10px] text-gray-400 font-bold">IMG</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                            </div>
                            <span className="text-sm font-bold text-gray-900">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3 border-t border-gray-100 pt-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Subtotal</span>
                          <span className="text-gray-900 font-semibold">₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Shipping</span>
                          <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                            {shipping === 0 ? 'FREE' : `₹${shipping}`}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Tax (5% GST)</span>
                          <span className="text-gray-900 font-semibold">₹{tax}</span>
                        </div>
                      </div>

                      <div className="border-t border-gray-100 mt-4 pt-4">
                        <div className="flex justify-between items-end">
                          <div>
                            <span className="text-gray-500 text-sm font-medium">Total Amount</span>
                            <p className="text-xs text-gray-400 mt-0.5">Inclusive of all taxes</p>
                          </div>
                          <span className="text-3xl font-extrabold text-gray-900">₹{total}</span>
                        </div>
                      </div>

                      {/* Security Badge */}
                      <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-green-900">Secure Checkout</p>
                          <p className="text-xs text-green-700">256-bit SSL encryption</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Provider Badges */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 text-center">Powered By</p>
                    <div className="flex justify-center items-center space-x-6">
                      <div className="text-center">
                        <div className="w-12 h-8 bg-blue-600 rounded-md flex items-center justify-center mb-1">
                          <span className="text-white text-[10px] font-bold">Razr</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium">Razorpay</span>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-8 bg-indigo-600 rounded-md flex items-center justify-center mb-1">
                          <span className="text-white text-[10px] font-bold">CF</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium">Cashfree</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}