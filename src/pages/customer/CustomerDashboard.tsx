import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, CreditCard, Heart, Star, ArrowRight, Clock, CheckCircle, Truck, Package } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_BOOKINGS, MOCK_NOTIFICATIONS, MOCK_PRODUCTS } from '../../lib/mockData';
import { formatCurrency, formatDate, getStatusColor, cn } from '../../lib/utils';
import StatCard from '../../components/cards/StatCard';
import ProductCard from '../../components/cards/ProductCard';
import PortalLayout from '../../components/layout/PortalLayout';

const STATUS_ICONS: Record<string, React.ComponentType<any>> = {
  pending: Clock,
  confirmed: CheckCircle,
  active: Truck,
  completed: Star,
};

export default function CustomerDashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <PortalLayout type="customer">
      {/* Header */}
      <div className="mb-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-1">Good morning ☀️</p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back, {firstName}!</h1>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard title="Total Bookings" value="12" change={25} icon={BookOpen} index={0} />
        <StatCard title="Active Rentals" value="1" icon={Package} iconColor="text-blue-600" iconBg="bg-blue-50 dark:bg-blue-950/50" index={1} />
        <StatCard title="Wallet Balance" value={formatCurrency(user?.walletBalance || 0)} icon={CreditCard} iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-950/50" index={2} />
        <StatCard title="Wishlist Items" value="8" icon={Heart} iconColor="text-red-500" iconBg="bg-red-50 dark:bg-red-950/50" index={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">My Bookings</h2>
            <Link to="/customer/bookings" className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {MOCK_BOOKINGS.map((booking, i) => {
              const Icon = STATUS_ICONS[booking.status] || Clock;
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="card p-4 flex items-center gap-4"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                    {booking.product?.images[0] && (
                      <img src={booking.product.images[0]} alt="" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">{booking.product?.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{formatDate(booking.startDate)} → {formatDate(booking.endDate)}</p>
                    <span className={cn('badge text-xs mt-1.5', getStatusColor(booking.status))}>{booking.status}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(booking.totalAmount)}</p>
                    <Icon className={cn('w-4 h-4 ml-auto mt-1', booking.status === 'completed' ? 'text-slate-400' : booking.status === 'active' ? 'text-blue-500' : 'text-emerald-500')} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Notifications</h2>
          <div className="space-y-3">
            {MOCK_NOTIFICATIONS.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={cn('card p-4', !n.read && 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20')}
              >
                <div className="flex items-start gap-3">
                  <div className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', !n.read ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600')} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{n.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{n.message}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recommended For You</h2>
          <Link to="/browse" className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            Browse All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOCK_PRODUCTS.slice(2, 6).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </PortalLayout>
  );
}
