import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, MapPin, Shield, Truck, Package, Calendar, ChevronLeft,
  ChevronRight, Heart, Share2, CheckCircle, AlertCircle, User
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../../lib/mockData';
import { formatCurrency, getStatusColor, cn } from '../../lib/utils';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
  const [currentImage, setCurrentImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const days = startDate && endDate
    ? Math.max(1, Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000))
    : 0;
  const totalRental = days * product.rentalPrice;
  const platformFee = Math.round(totalRental * 0.05);
  const totalPayable = totalRental + platformFee + product.securityDeposit;

  const handleBook = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    if (!startDate || !endDate) { toast.error('Please select dates'); return; }
    toast.success('Booking initiated! Redirecting to payment...');
    setTimeout(() => navigate('/customer/bookings'), 1500);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link to="/browse" className="hover:text-slate-900 dark:hover:text-white transition-colors">Browse</Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-slate-900 dark:text-white truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 mb-3 group">
              <img
                src={product.images[currentImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImage(v => (v - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={() => setCurrentImage(v => (v + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={cn('w-16 h-16 rounded-xl overflow-hidden border-2 transition-all', currentImage === i ? 'border-emerald-500' : 'border-transparent')}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <span className={cn('badge text-xs mb-2', getStatusColor(product.status))}>
                  {product.status}
                </span>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white leading-tight">{product.name}</h1>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setLiked(v => !v)}
                  className={cn('p-2.5 rounded-xl border transition-all', liked ? 'bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800')}
                >
                  <Heart className={cn('w-5 h-5', liked ? 'fill-red-500 text-red-500' : 'text-slate-400')} />
                </button>
                <button className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                  <Share2 className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn('w-4 h-4', i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300')} />
                ))}
                <span className="font-semibold text-sm ml-1">{product.rating}</span>
                <span className="text-sm text-slate-500">({product.reviewCount} reviews)</span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <div className="flex items-center gap-1 text-sm text-slate-500">
                <MapPin className="w-4 h-4" /> {product.location}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">{formatCurrency(product.rentalPrice)}</span>
              <span className="text-slate-500">/{product.rentalPeriod}</span>
              <span className="text-sm text-slate-400 ml-2">+ {formatCurrency(product.securityDeposit)} deposit</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize">
                Condition: {product.condition.replace('_', ' ')}
              </span>
              {product.deliveryAvailable && (
                <span className="badge bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <Truck className="w-3 h-3" /> Delivery Available
                </span>
              )}
              {product.pickupAvailable && (
                <span className="badge bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center gap-1">
                  <Package className="w-3 h-3" /> Pickup Available
                </span>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{product.description}</p>

            {/* Booking form */}
            <div className="card p-5 mb-6">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-500" /> Select Rental Dates
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="label">Start Date</label>
                  <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="input" />
                </div>
                <div>
                  <label className="label">End Date</label>
                  <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} min={startDate} className="input" />
                </div>
              </div>
              {days > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-4 text-sm space-y-2">
                  <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">{formatCurrency(product.rentalPrice)} × {days} day{days !== 1 ? 's' : ''}</span><span className="font-medium">{formatCurrency(totalRental)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Platform fee (5%)</span><span className="font-medium">{formatCurrency(platformFee)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Security deposit (refundable)</span><span className="font-medium">{formatCurrency(product.securityDeposit)}</span></div>
                  <div className="flex justify-between font-bold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-700 pt-2">
                    <span>Total Payable</span><span>{formatCurrency(totalPayable)}</span>
                  </div>
                </motion.div>
              )}
              <button onClick={handleBook} className="btn-primary w-full py-4 text-base">
                {isAuthenticated ? 'Book & Pay via Razorpay' : 'Sign In to Book'}
              </button>
              <p className="text-xs text-slate-400 text-center mt-2 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" /> Deposit refunded within 24 hrs of return
              </p>
            </div>

            {/* Lender */}
            {product.lender && (
              <div className="flex items-center gap-4 p-4 card">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${product.lender.name}`} alt="" className="w-12 h-12 rounded-full bg-emerald-100" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">{product.lender.name}</p>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <CheckCircle className="w-3 h-3 text-emerald-500" /> KYC Verified Lender
                  </div>
                </div>
                <button className="btn-outline text-sm px-4 py-2">Message</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
