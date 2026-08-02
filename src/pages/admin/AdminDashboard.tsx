import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Package, BookOpen, IndianRupee, ShieldCheck, AlertCircle,
  TrendingUp, CheckCircle, X, Eye, Ban, ChevronRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ADMIN_STATS, REVENUE_DATA, MOCK_PRODUCTS } from '../../lib/mockData';
import { formatCurrency, getStatusColor, cn } from '../../lib/utils';
import StatCard from '../../components/cards/StatCard';
import PortalLayout from '../../components/layout/PortalLayout';
import toast from 'react-hot-toast';

const PENDING_KYC = [
  { id: 'k1', name: 'Aditya Kumar', email: 'aditya@example.com', submitted: '2024-08-01', city: 'Mumbai', docs: 4 },
  { id: 'k2', name: 'Meena Pillai', email: 'meena@example.com', submitted: '2024-08-02', city: 'Chennai', docs: 4 },
  { id: 'k3', name: 'Rohan Desai', email: 'rohan@example.com', submitted: '2024-08-02', city: 'Pune', docs: 3 },
];

const RECENT_USERS = [
  { id: 'u1', name: 'Ananya Singh', role: 'customer', email: 'ananya@ex.com', joined: '2024-08-02', status: 'active' },
  { id: 'u2', name: 'Vikram Nair', role: 'lender', email: 'vikram@ex.com', joined: '2024-08-01', status: 'active' },
  { id: 'u3', name: 'Divya Reddy', role: 'customer', email: 'divya@ex.com', joined: '2024-07-31', status: 'suspended' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'kyc' | 'products' | 'users'>('kyc');
  const [kycItems, setKycItems] = useState(PENDING_KYC);

  const approveKYC = (id: string) => {
    setKycItems(prev => prev.filter(k => k.id !== id));
    toast.success('KYC approved successfully');
  };
  const rejectKYC = (id: string) => {
    setKycItems(prev => prev.filter(k => k.id !== id));
    toast.error('KYC rejected');
  };

  return (
    <PortalLayout type="admin">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-slate-500 mt-1">Platform overview and management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard title="Total Users" value={ADMIN_STATS.totalUsers.toLocaleString()} change={14} icon={Users} iconColor="text-blue-600" iconBg="bg-blue-50 dark:bg-blue-950/50" index={0} />
        <StatCard title="Active Products" value={ADMIN_STATS.totalProducts.toLocaleString()} change={8} icon={Package} iconColor="text-emerald-600" index={1} />
        <StatCard title="Total Bookings" value={ADMIN_STATS.totalBookings.toLocaleString()} change={22} icon={BookOpen} iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-950/50" index={2} />
        <StatCard title="Platform Revenue" value={`₹${(ADMIN_STATS.totalRevenue / 100000).toFixed(1)}L`} change={31} icon={IndianRupee} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950/50" index={3} />
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Pending KYC', count: ADMIN_STATS.pendingKYC, color: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300', icon: ShieldCheck },
          { label: 'Product Reviews', count: ADMIN_STATS.pendingProducts, color: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300', icon: Package },
          { label: 'Active Bookings', count: ADMIN_STATS.activeBookings, color: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300', icon: BookOpen },
        ].map(({ label, count, color, icon: Icon }) => (
          <div key={label} className={`flex items-center gap-3 p-4 rounded-2xl border ${color}`}>
            <Icon className="w-5 h-5 shrink-0" />
            <div>
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-sm font-medium">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="card p-6">
          <h2 className="font-bold text-slate-900 dark:text-white mb-6">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: any) => [formatCurrency(v as number), 'Revenue']}
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 12, color: '#f1f5f9', fontSize: 12 }}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bookings chart */}
        <div className="card p-6">
          <h2 className="font-bold text-slate-900 dark:text-white mb-6">Bookings Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 12, color: '#f1f5f9', fontSize: 12 }} />
              <Line type="monotone" dataKey="bookings" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3, fill: '#6366f1' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Management Tabs */}
      <div className="card overflow-hidden">
        <div className="flex border-b border-slate-100 dark:border-slate-800">
          {[
            { key: 'kyc', label: 'Pending KYC', count: kycItems.length },
            { key: 'products', label: 'Product Reviews', count: ADMIN_STATS.pendingProducts },
            { key: 'users', label: 'Recent Users', count: RECENT_USERS.length },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={cn(
                'flex items-center gap-2 px-5 py-4 text-sm font-semibold transition-all border-b-2 -mb-px',
                activeTab === tab.key
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              )}
            >
              {tab.label}
              {tab.count > 0 && <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{tab.count}</span>}
            </button>
          ))}
        </div>

        <div className="p-5">
          {/* KYC Reviews */}
          {activeTab === 'kyc' && (
            <div className="space-y-4">
              {kycItems.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                  <p className="font-semibold text-slate-900 dark:text-white">All caught up!</p>
                  <p className="text-sm text-slate-500">No pending KYC reviews</p>
                </div>
              ) : kycItems.map((kyc, i) => (
                <motion.div key={kyc.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${kyc.name}`} alt="" className="w-10 h-10 rounded-full bg-slate-200" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{kyc.name}</p>
                    <p className="text-xs text-slate-500">{kyc.email} · {kyc.city} · {kyc.docs}/4 docs</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => approveKYC(kyc.id)} className="flex items-center gap-1 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-lg text-sm font-medium hover:bg-emerald-200 dark:hover:bg-emerald-900 transition-colors">
                      <CheckCircle className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button onClick={() => rejectKYC(kyc.id)} className="flex items-center gap-1 px-3 py-1.5 bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 rounded-lg text-sm font-medium hover:bg-red-200 dark:hover:bg-red-900 transition-colors">
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Product Reviews */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              {MOCK_PRODUCTS.slice(0, 4).map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover bg-slate-200" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.category} · {formatCurrency(p.rentalPrice)}/{p.rentalPeriod} · {p.location}</p>
                  </div>
                  <span className={cn('badge text-xs shrink-0', getStatusColor(p.status))}>{p.status}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => toast.success('Product approved!')} className="flex items-center gap-1 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-lg text-sm font-medium transition-colors hover:bg-emerald-200">
                      <CheckCircle className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button onClick={() => toast.error('Product rejected')} className="flex items-center gap-1 px-3 py-1.5 bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 rounded-lg text-sm font-medium transition-colors hover:bg-red-200">
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Users */}
          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    <th className="pb-3 pr-4">User</th>
                    <th className="pb-3 pr-4">Role</th>
                    <th className="pb-3 pr-4">Joined</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {RECENT_USERS.map(u => (
                    <tr key={u.id} className="py-3">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} alt="" className="w-8 h-8 rounded-full bg-slate-100" />
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white text-sm">{u.name}</p>
                            <p className="text-xs text-slate-500">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        <span className={cn('badge text-xs capitalize', u.role === 'lender' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300')}>{u.role}</span>
                      </td>
                      <td className="py-3 pr-4 text-sm text-slate-500">{u.joined}</td>
                      <td className="py-3 pr-4">
                        <span className={cn('badge text-xs', u.status === 'active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300')}>{u.status}</span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors" title="View">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => toast('User suspended', { icon: '⚠️' })} className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors" title="Suspend">
                            <AlertCircle className="w-4 h-4" />
                          </button>
                          <button onClick={() => toast.error('User banned')} className="p-1.5 text-slate-400 hover:text-red-500 transition-colors" title="Ban">
                            <Ban className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PortalLayout>
  );
}
