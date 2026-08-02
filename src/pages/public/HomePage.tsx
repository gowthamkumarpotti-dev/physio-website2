import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, ArrowRight, Star, Shield, Zap, TrendingUp,
  ChevronDown, MapPin, Calendar, Package, Users, IndianRupee, Award
} from 'lucide-react';
import { CATEGORIES, MOCK_PRODUCTS } from '../../lib/mockData';
import ProductCard from '../../components/cards/ProductCard';
import Footer from '../../components/layout/Footer';

const STATS = [
  { value: '50K+', label: 'Active Listings', icon: Package },
  { value: '2.4L+', label: 'Happy Renters', icon: Users },
  { value: '₹8Cr+', label: 'Earned by Lenders', icon: IndianRupee },
  { value: '4.9★', label: 'Average Rating', icon: Award },
];

const TESTIMONIALS = [
  { name: 'Rahul Verma', role: 'Filmmaker, Mumbai', avatar: 'Rahul', text: 'Rented a RED Cinema camera for just ₹4,000/day. Saved ₹6 lakh on equipment for my short film. Game-changer!' },
  { name: 'Sneha Krishnan', role: 'Event Planner, Chennai', avatar: 'Sneha', text: "I list my projector and tents during weekends. Made over ₹1.2 lakh this year without any effort. It's amazing!" },
  { name: 'Karan Mehta', role: 'Travel Blogger, Delhi', avatar: 'Karan', text: 'Rented a camper van for my Ladakh trip. Much cheaper than buying, and the lender was incredibly helpful.' },
];

const FAQS = [
  { q: 'How does renting work?', a: 'Browse items, select dates, pay securely, pick up or get delivery. Return when done. Simple as that.' },
  { q: 'Is my security deposit safe?', a: 'Yes. Security deposits are held in escrow and automatically refunded within 24 hours of a dispute-free return.' },
  { q: 'What if an item is damaged?', a: 'We have a comprehensive damage protection policy. Lenders are covered up to the stated item value after investigation.' },
  { q: 'How do I become a lender?', a: "Register, complete KYC verification (Aadhaar + PAN), and start listing. It takes under 24 hours to get approved." },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/browse?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500 rounded-full filter blur-[120px]" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500 rounded-full filter blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500 rounded-full filter blur-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6"
            >
              <Zap className="w-4 h-4" />
              India's #1 Peer-to-Peer Rental Platform
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
            >
              Why Buy When{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                You Can Rent?
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
            >
              Access thousands of products from trusted locals. Cameras, cars, tools, gadgets — rent anything for any duration at a fraction of the cost.
            </motion.p>

            {/* Search bar */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search cameras, vehicles, tools..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 dark:bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white/15 transition-all backdrop-blur-sm text-lg"
                />
              </div>
              <div className="flex gap-3">
                <button type="button" className="flex items-center gap-2 px-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-white/15 transition-all backdrop-blur-sm whitespace-nowrap">
                  <MapPin className="w-4 h-4 text-emerald-400" /> Mumbai
                </button>
                <button type="submit" className="px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all shadow-emerald flex items-center gap-2 whitespace-nowrap">
                  Search <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.form>

            {/* Quick categories */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-2"
            >
              {['Cameras 📷', 'Vehicles 🚗', 'Electronics 💻', 'Tools 🔧', 'Sports ⚽', 'Furniture 🛋️'].map(cat => (
                <button
                  key={cat}
                  onClick={() => navigate(`/browse?category=${cat.split(' ')[0]}`)}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-slate-300 hover:bg-white/20 hover:text-white text-sm transition-all backdrop-blur-sm"
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto"
          >
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Icon className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">Explore</span>
            <h2 className="section-title mt-2">Browse by Category</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/browse?category=${cat.name}`}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-900 border-2 border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 transition-all group card-hover"
                >
                  <div className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <div className="text-center">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{cat.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{cat.productCount}+ items</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">Trending Now</span>
              <h2 className="section-title mt-2">Featured Rentals</h2>
            </div>
            <Link to="/browse" className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold hover:gap-3 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_PRODUCTS.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
            <h2 className="section-title mt-2">Rent in 3 Easy Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '01', icon: Search, title: 'Find What You Need', desc: 'Browse thousands of listings. Filter by location, category, and price. Read real reviews.' },
              { step: '02', icon: Calendar, title: 'Book & Pay Securely', desc: 'Select your dates, pay via Razorpay. Your deposit is held in escrow until safe return.' },
              { step: '03', icon: Package, title: 'Rent & Return', desc: 'Pick up or get delivery. Enjoy your rental. Return it and get your deposit back instantly.' },
            ].map(({ step, icon: Icon, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 mb-4">
                  <Icon className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a lender CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Turn Your Idle Items into{' '}
                <span className="text-emerald-100">Monthly Income</span>
              </h2>
              <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
                List your camera, car, tools, or furniture. Lenders on RentEverything earn an average of ₹18,000/month from items collecting dust.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register?role=lender" className="bg-white text-emerald-700 font-bold px-8 py-4 rounded-xl hover:bg-emerald-50 transition-colors text-center shadow-lg">
                  Start Earning Today
                </Link>
                <Link to="/become-lender" className="border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-center">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Avg monthly earnings', value: '₹18,000' },
                { label: 'KYC approval time', value: '< 24 hrs' },
                { label: 'Items listed', value: '50,000+' },
                { label: 'Lender satisfaction', value: '4.9 / 5' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                  <div className="text-2xl font-bold text-white mb-1">{value}</div>
                  <div className="text-sm text-emerald-100">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase tracking-wider">Stories</span>
            <h2 className="section-title mt-2">Loved by Thousands</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.avatar}`}
                    alt={t.name}
                    className="w-10 h-10 rounded-full bg-emerald-100"
                  />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Why RentEverything?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Secure Deposits', desc: 'Security deposits are held in escrow. Fully refunded on safe return.', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/30' },
              { icon: Star, title: 'Verified Lenders', desc: 'Every lender undergoes KYC with Aadhaar & PAN. Rent with confidence.', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/30' },
              { icon: Zap, title: 'Instant Booking', desc: 'Book in minutes. Pay securely via Razorpay. No hidden charges.', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/30' },
              { icon: TrendingUp, title: 'Fair Pricing', desc: 'Transparent pricing. Daily, weekly, or monthly rates that make sense.', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
              { icon: MapPin, title: 'Near You', desc: 'Find rentals in your city or neighborhood. Pickup or get delivery.', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/30' },
              { icon: Users, title: 'Community Trust', desc: 'Powered by real reviews. 240,000+ verified users across India.', color: 'text-teal-500', bg: 'bg-teal-50 dark:bg-teal-950/30' },
            ].map(({ icon: Icon, title, desc, color, bg }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex gap-4"
              >
                <div className={`p-3 rounded-xl shrink-0 h-fit ${bg}`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">{title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map(({ q, a }, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">{q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
