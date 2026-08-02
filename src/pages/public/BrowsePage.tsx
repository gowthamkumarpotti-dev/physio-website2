import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, MapPin, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_PRODUCTS, CATEGORIES } from '../../lib/mockData';
import ProductCard from '../../components/cards/ProductCard';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 – ₹1,500', min: 500, max: 1500 },
  { label: '₹1,500 – ₹3,000', min: 1500, max: 3000 },
  { label: 'Above ₹3,000', min: 3000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: 'Most Popular', value: 'views' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Newest First', value: 'newest' },
];

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState('views');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [deliveryOnly, setDeliveryOnly] = useState(false);

  const filtered = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    if (query) products = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()));
    if (selectedCategory !== 'All') products = products.filter(p => p.category === selectedCategory);
    const range = PRICE_RANGES[priceRange];
    products = products.filter(p => p.rentalPrice >= range.min && p.rentalPrice <= range.max);
    if (deliveryOnly) products = products.filter(p => p.deliveryAvailable);
    switch (sortBy) {
      case 'price_asc': products.sort((a, b) => a.rentalPrice - b.rentalPrice); break;
      case 'price_desc': products.sort((a, b) => b.rentalPrice - a.rentalPrice); break;
      case 'rating': products.sort((a, b) => b.rating - a.rating); break;
      case 'views': products.sort((a, b) => b.views - a.views); break;
    }
    return products;
  }, [query, selectedCategory, priceRange, sortBy, deliveryOnly]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Search bar */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            {selectedCategory !== 'All' ? `${selectedCategory} Rentals` : 'Browse All Rentals'}
          </h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search anything to rent..."
                className="input pl-12 text-lg"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setFiltersOpen(v => !v)}
              className="flex items-center gap-2 btn-secondary"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {(priceRange > 0 || deliveryOnly) && <span className="w-2 h-2 bg-emerald-500 rounded-full" />}
            </button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input appearance-none pr-8 cursor-pointer"
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {['All', ...CATEGORIES.map(c => c.name)].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-emerald-500 text-white shadow-emerald' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="card p-5 mb-6 overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="label">Price Range</label>
                  {PRICE_RANGES.map((r, i) => (
                    <label key={i} className="flex items-center gap-2 py-1.5 cursor-pointer">
                      <input type="radio" name="price" checked={priceRange === i} onChange={() => setPriceRange(i)} className="accent-emerald-500" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{r.label}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="label">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input placeholder="Enter city..." className="input pl-9 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="label">Options</label>
                  <label className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input type="checkbox" checked={deliveryOnly} onChange={e => setDeliveryOnly(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
                    <span className="text-sm text-slate-700 dark:text-slate-300">Delivery available</span>
                  </label>
                  <label className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input type="checkbox" className="accent-emerald-500 w-4 h-4" />
                    <span className="text-sm text-slate-700 dark:text-slate-300">4+ star rating only</span>
                  </label>
                  <label className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input type="checkbox" className="accent-emerald-500 w-4 h-4" />
                    <span className="text-sm text-slate-700 dark:text-slate-300">Available this weekend</span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No items found</h3>
            <p className="text-slate-500">Try adjusting your search or filters</p>
            <button onClick={() => { setQuery(''); setSelectedCategory('All'); setPriceRange(0); }} className="btn-primary mt-4 inline-flex">
              Clear Filters
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
