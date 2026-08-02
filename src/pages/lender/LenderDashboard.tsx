import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Package, BookOpen, Wallet, ArrowRight, Eye, AlertCircle, CheckCircle, Clock, Upload } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { MOCK_PRODUCTS, LENDER_BOOKINGS, REVENUE_DATA } from '../../lib/mockData';
import { formatCurrency, formatDate, getStatusColor, cn } from '../../lib/utils';
import StatCard from '../../components/cards/StatCard';
import PortalLayout from '../../components/layout/PortalLayout';

export default function LenderDashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'Lender';
  const kycApproved = user?.kycStatus === 'approved';

  return (
    <PortalLayout type="lender">
      {/* KYC Alert */}
      {!kycApproved && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl mb-6"
        >
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-sm text-amber-700 dark:text-amber-300">
            Complete your <strong>KYC verification</strong> to start listing products.
          </p>
          <Link to="/lender/kyc" className="ml-auto btn-primary text-sm py-2 px-4 shrink-0">Complete KYC</Link>
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-1">Lender Portal</p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome, {firstName}!</h1>
        </div>
        <Link to="/lender/upload" className="btn-primary flex items-center gap-2">
          <Upload className="w-4 h-4" /> List a Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard title="Total Earnings" value="₹1,58,400" change={18} icon={TrendingUp} index={0} />
        <StatCard title="Active Listings" value="6" icon={Package} iconColor="text-blue-600" iconBg="bg-blue-50 dark:bg-blue-950/50" index={1} change={0} />
        <StatCard title="Total Bookings" value="47" change={12} icon={BookOpen} iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-950/50" index={2} />
        <StatCard title="Wallet Balance" value={formatCurrency(user?.walletBalance || 15800)} icon={Wallet} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950/50" index={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue chart */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: any) => [formatCurrency(v as number), 'Revenue']}
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 12, color: '#f1f5f9', fontSize: 12 }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent bookings */}
        <div className="card p-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Requests</h2>
          <div className="space-y-3">
            {LENDER_BOOKINGS.slice(0, 4).map((b, i) => (
              <motion.div key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <img src={b.product?.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{b.product?.name}</p>
                  <p className="text-xs text-slate-500">{b.customer?.name}</p>
                </div>
                <span className={cn('badge text-xs', getStatusColor(b.status))}>{b.status}</span>
              </motion.div>
            ))}
            <Link to="/lender/bookings" className="block text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium py-2 hover:underline">
              View All Bookings →
            </Link>
          </div>
        </div>
      </div>

      {/* My products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">My Products</h2>
          <Link to="/lender/products" className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            Manage All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_PRODUCTS.slice(0, 3).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card p-4 card-hover flex gap-4"
            >
              <img src={product.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover bg-slate-100 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">{product.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{formatCurrency(product.rentalPrice)}/{product.rentalPeriod}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className={cn('badge text-xs', getStatusColor(product.status))}>{product.status}</span>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Eye className="w-3 h-3" /> {product.views.toLocaleString()}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}
