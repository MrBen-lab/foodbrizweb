'use client';

import { Header, ProductCard } from '@/app/components';
import { FEATURED_PRODUCTS } from '@/app/lib/products';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useCart } from '@/app/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductDetailPage() {
  const params = useParams();
  const { addItem, isInCart, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'nutrition'>('description');

  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = FEATURED_PRODUCTS.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setSelectedImage(0);
  }, [id]);

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-3">Product Not Found</h1>
            <p className="text-slate-500 mb-8">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors"
            >
              Browse All Products
            </Link>
          </motion.div>
        </div>
      </>
    );
  }

  const cartQty = getItemQuantity(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const images = product.gallery?.length
    ? [product.image, ...product.gallery]
    : [product.image, '/placeholder-product.jpg'];

  const relatedProducts = FEATURED_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    setIsAdding(true);
    addItem(product, quantity);
    setTimeout(() => setIsAdding(false), 1200);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addItem(product, quantity);
    window.location.href = '/checkout';
  };

  const tabs = [
    { id: 'description' as const, label: 'Description', icon: '📝' },
    { id: 'ingredients' as const, label: 'Ingredients', icon: '🌿' },
    { id: 'nutrition' as const, label: 'Nutrition', icon: '📊' },
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-slate-500 mb-8"
          >
            <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/products" className="hover:text-brand-600 transition-colors">Products</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-900 font-medium truncate max-w-[200px]">{product.name}</span>
          </motion.nav>

          {/* Main Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 aspect-square">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    src={images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder-product.jpg';
                    }}
                  />
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {discountPercent && (
                    <span className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-lg shadow-lg">
                      {discountPercent}% OFF
                    </span>
                  )}
                  {product.isNew && (
                    <span className="px-3 py-1.5 bg-brand-500 text-white text-xs font-bold rounded-lg shadow-lg">
                      NEW
                    </span>
                  )}
                  {product.isBestseller && (
                    <span className="px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-lg shadow-lg">
                      BESTSELLER
                    </span>
                  )}
                </div>

                {/* Stock Badge */}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                    <span className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl text-lg">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnail Strip */}
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        selectedImage === i ? 'border-brand-500 shadow-md' : 'border-transparent hover:border-slate-300'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col"
            >
              {/* Category & Title */}
              <div className="mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider rounded-full border border-brand-100">
                  {product.category === 'pickle' ? '🌶️ Pickle' : '🍱 Ready-to-Eat'}
                  {product.subcategory && (
                    <span className="text-brand-400">• {product.subcategory}</span>
                  )}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-5 h-5 ${star <= Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
                <span className="text-sm text-slate-400">({product.reviews.toLocaleString()} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl lg:text-5xl font-extrabold text-brand-600">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-slate-400 line-through">₹{product.originalPrice}</span>
                )}
                {product.unitPrice && (
                  <span className="text-sm text-slate-500 font-medium">(₹{product.unitPrice}/{product.unit})</span>
                )}
              </div>

              {/* Short Description */}
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                {product.shortDescription || product.description}
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[
                  { icon: '⚖️', label: 'Weight', value: product.weight },
                  { icon: '⏱️', label: 'Shelf Life', value: product.shelfLife },
                  { icon: '🔥', label: 'Spice Level', value: product.spiceLevel },
                  { icon: '📦', label: 'Stock', value: product.inStock ? `${product.stockCount} left` : 'Out of Stock' },
                ].map((item) => (
                  item.value && (
                    <div key={item.label} className="bg-white rounded-xl p-3 border border-slate-100 text-center">
                      <span className="text-2xl mb-1 block">{item.icon}</span>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">{item.label}</span>
                      <span className="text-sm font-bold text-slate-900">{item.value}</span>
                    </div>
                  )
                ))}
              </div>

              {/* Preparation Note */}
              {product.preparationTime && (
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100 mb-6">
                  <span className="text-2xl">👨‍🍳</span>
                  <div>
                    <p className="text-sm font-semibold text-amber-900">Ready in {product.preparationTime}</p>
                    <p className="text-xs text-amber-700">{product.preparationMethod}</p>
                  </div>
                </div>
              )}

              {/* Quantity & Actions */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-slate-700">Quantity:</span>
                  <div className="flex items-center bg-slate-100 rounded-xl p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 bg-white rounded-lg text-slate-600 hover:text-brand-600 hover:shadow-md transition-all active:scale-95 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="w-14 text-center font-bold text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 bg-white rounded-lg text-slate-600 hover:text-brand-600 hover:shadow-md transition-all active:scale-95 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  {cartQty > 0 && (
                    <span className="text-sm text-brand-600 font-medium">
                      {cartQty} in cart
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  <motion.button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAdding}
                    whileTap={product.inStock ? { scale: 0.98 } : {}}
                    className={`flex-1 px-6 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                      isAdding
                        ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                        : 'bg-gradient-to-r from-brand-600 to-amber-600 text-white shadow-lg shadow-brand-500/25 hover:shadow-xl hover:-translate-y-0.5'
                    } disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed`}
                  >
                    {isAdding ? (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add to Cart
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={!product.inStock}
                    whileTap={product.inStock ? { scale: 0.98 } : {}}
                    className="flex-1 px-6 py-4 border-2 border-brand-600 text-brand-600 font-bold text-lg rounded-2xl hover:bg-brand-50 transition-all disabled:border-slate-200 disabled:text-slate-300 disabled:cursor-not-allowed"
                  >
                    Buy Now
                  </motion.button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: '🌿', label: '100% Natural' },
                  { icon: '🚚', label: 'Free Shipping ₹500+' },
                  { icon: '🔒', label: 'Secure Payment' },
                ].map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center text-center p-3 bg-white rounded-xl border border-slate-100">
                    <span className="text-2xl mb-1">{badge.icon}</span>
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{badge.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tabs Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              {/* Tab Headers */}
              <div className="flex border-b border-slate-100">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-6 py-4 text-sm font-bold transition-all relative ${
                      activeTab === tab.id
                        ? 'text-brand-600 bg-brand-50/50'
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="mr-2">{tab.icon}</span>
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'description' && (
                      <div className="space-y-4">
                        <p className="text-slate-600 leading-relaxed text-lg">{product.description}</p>
                        {product.tags && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {product.tags.map((tag) => (
                              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === 'ingredients' && (
                      <div>
                        {product.ingredients ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {product.ingredients.map((ingredient) => (
                              <div key={ingredient} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
                                <span className="w-2 h-2 bg-brand-500 rounded-full" />
                                <span className="text-sm font-medium text-slate-700">{ingredient}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-slate-500">Ingredient information coming soon.</p>
                        )}
                      </div>
                    )}

                    {activeTab === 'nutrition' && (
                      <div>
                        {product.nutritionalInfo ? (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                              <div key={key} className="text-center p-4 bg-slate-50 rounded-2xl">
                                <p className="text-2xl font-extrabold text-slate-900">{value}</p>
                                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">{key}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-slate-500">Nutritional information coming soon.</p>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-16 lg:mt-24"
            >
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">You May Also Like</h2>
                  <p className="text-slate-500 mt-2">More {product.category === 'pickle' ? 'pickles' : 'ready-to-eat meals'} from our kitchen</p>
                </div>
                <Link
                  href="/products"
                  className="hidden sm:flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 transition-colors group"
                >
                  View All
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relProduct, i) => (
                  <motion.div
                    key={relProduct.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                  >
                    <ProductCard product={relProduct} index={i} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}