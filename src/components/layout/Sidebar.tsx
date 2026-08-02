import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Package, BookOpen, CreditCard, User, Bell,
  Star, Heart, MessageSquare, TrendingUp, Users, ShieldCheck,
  Settings, FileText, Tag, BarChart3, ChevronLeft, ChevronRight,
  Wallet, Upload, AlertCircle, LogOut, Home
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LENDER_LINKS = [
  { label: 'Dashboard', href: '/lender', icon: LayoutDashboard },
  { label: 'My Products', href: '/lender/products', icon: Package },
  { label: 'Upload Product', href: '/lender/upload', icon: Upload },
  { label: 'Bookings', href: '/lender/bookings', icon: BookOpen },
  { label: 'Earnings', href: '/lender/earnings', icon: TrendingUp },
  { label: 'Wallet', href: '/lender/wallet', icon: Wallet },
  { label: 'KYC Status', href: '/lender/kyc', icon: ShieldCheck },
  { label: 'Notifications', href: '/lender/notifications', icon: Bell },
  { label: 'Profile', href: '/lender/profile', icon: User },
];

const CUSTOMER_LINKS = [
  { label: 'Dashboard', href: '/customer', icon: LayoutDashboard },
  { label: 'Browse', href: '/browse', icon: Package },
  { label: 'My Bookings', href: '/customer/bookings', icon: BookOpen },
  { label: 'Wishlist', href: '/customer/wishlist', icon: Heart },
  { label: 'Payments', href: '/customer/payments', icon: CreditCard },
  { label: 'Reviews', href: '/customer/reviews', icon: Star },
  { label: 'Messages', href: '/customer/messages', icon: MessageSquare },
  { label: 'Notifications', href: '/customer/notifications', icon: Bell },
  { label: 'Profile', href: '/customer/profile', icon: User },
];

const ADMIN_LINKS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Bookings', href: '/admin/bookings', icon: BookOpen },
  { label: 'KYC Reviews', href: '/admin/kyc', icon: ShieldCheck, badge: 47 },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Categories', href: '/admin/categories', icon: Tag },
  { label: 'Reports', href: '/admin/reports', icon: FileText },
  { label: 'Notifications', href: '/admin/notifications', icon: Bell },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

interface SidebarProps {
  type: 'lender' | 'customer' | 'admin';
}

export default function Sidebar({ type }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = type === 'lender' ? LENDER_LINKS : type === 'admin' ? ADMIN_LINKS : CUSTOMER_LINKS;
  const accentColor = type === 'admin' ? 'from-blue-500 to-indigo-600' : 'from-emerald-500 to-teal-600';

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="h-screen sticky top-0 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col z-40 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 min-w-0"
            >
              <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center shrink-0', accentColor)}>
                <Package className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white truncate">
                {type === 'admin' ? 'Admin' : type === 'lender' ? 'Lender' : 'My'} Portal
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(v => !v)}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-auto"
        >
          {collapsed ? <ChevronRight className="w-4 h-4 text-slate-500" /> : <ChevronLeft className="w-4 h-4 text-slate-500" />}
        </button>
      </div>

      {/* User info */}
      <div className={cn('flex items-center gap-3 p-4 border-b border-slate-100 dark:border-slate-800', collapsed && 'justify-center')}>
        <img
          src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
          alt={user?.name}
          className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/20 shrink-0"
        />
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
              <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate capitalize">{user?.role}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {links.map(link => {
          const Icon = link.icon;
          const isActive = location.pathname === link.href || (link.href !== `/${type}` && location.pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'sidebar-link',
                isActive && 'active',
                collapsed && 'justify-center px-2'
              )}
              title={collapsed ? link.label : undefined}
            >
              <Icon className={cn('w-5 h-5 shrink-0', isActive ? 'text-emerald-600 dark:text-emerald-400' : '')} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="truncate">
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!collapsed && (link as any).badge && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {(link as any).badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer links */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
        <Link to="/" className={cn('sidebar-link', collapsed && 'justify-center px-2')} title={collapsed ? 'Home' : undefined}>
          <Home className="w-5 h-5 shrink-0" />
          <AnimatePresence>{!collapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Home</motion.span>}</AnimatePresence>
        </Link>
        <button
          onClick={() => { logout(); navigate('/'); }}
          className={cn('sidebar-link w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600', collapsed && 'justify-center px-2')}
          title={collapsed ? 'Sign Out' : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <AnimatePresence>{!collapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Sign Out</motion.span>}</AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
