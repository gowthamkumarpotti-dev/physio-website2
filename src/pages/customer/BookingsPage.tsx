import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Star, MessageSquare, RefreshCw } from 'lucide-react';
import { MOCK_BOOKINGS } from '../../lib/mockData';
import { formatCurrency, formatDate, getStatusColor, cn } from '../../lib/utils';
import PortalLayout from '../../components/layout/PortalLayout';
import toast from 'react-hot-toast';

const TABS = ['All', 'Active', 'Confirmed', 'Completed', 'Cancelled'];

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All' ? MOCK_BOOKINGS : MOCK_BOOKINGS.filter(b => b.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <PortalLayout type="customer">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Bookings</h1>
        <p className="text-slate-500 mt-1">Track and manage all your rentals</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 mb-6 overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn('px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all',
              activeTab === tab ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No bookings found</h3>
          <p className="text-slate-500">Your {activeTab.toLowerCase()} bookings will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((booking, i) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card p-5"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Product Image */}
                <div className="w-full sm:w-28 h-28 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                  {booking.product?.images[0] && (
                    <img src={booking.product.images[0]} alt="" className="w-full h-full object-cover" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold text-slate-900 dark:text-white">{booking.product?.name}</h3>
                    <span className={cn('badge text-xs shrink-0', getStatusColor(booking.status))}>{booking.status}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-slate-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {booking.product?.location}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-lg text-slate-900 dark:text-white">{formatCurrency(booking.totalAmount)}</span>
                      <span className="text-xs text-slate-500 ml-2">+ {formatCurrency(booking.securityDeposit)} deposit</span>
                    </div>
                    <div className="flex gap-2">
                      {booking.status === 'completed' && (
                        <button onClick={() => toast.success('Review submitted!')} className="flex items-center gap-1 text-xs btn-outline py-1.5 px-3">
                          <Star className="w-3 h-3" /> Rate
                        </button>
                      )}
                      <button className="flex items-center gap-1 text-xs btn-secondary py-1.5 px-3">
                        <MessageSquare className="w-3 h-3" /> Message
                      </button>
                      {(booking.status === 'pending' || booking.status === 'confirmed') && (
                        <button onClick={() => toast('Cancellation requested', { icon: '⚠️' })} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-xl text-red-600 border border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </PortalLayout>
  );
}
