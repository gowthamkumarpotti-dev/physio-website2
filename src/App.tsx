import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import { Loader2 } from 'lucide-react';

const HomePage = lazy(() => import('./pages/public/HomePage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const BrowsePage = lazy(() => import('./pages/public/BrowsePage'));
const ProductDetailPage = lazy(() => import('./pages/public/ProductDetailPage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'));
const CustomerDashboard = lazy(() => import('./pages/customer/CustomerDashboard'));
const BookingsPage = lazy(() => import('./pages/customer/BookingsPage'));
const LenderDashboard = lazy(() => import('./pages/lender/LenderDashboard'));
const UploadProductPage = lazy(() => import('./pages/lender/UploadProductPage'));
const KYCPage = lazy(() => import('./pages/lender/KYCPage'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-right" toastOptions={{
            duration: 3500,
            style: { borderRadius: '12px', fontSize: '14px', fontWeight: '500', padding: '12px 16px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)' },
            success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }} />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/browse" element={<BrowsePage />} />
              <Route path="/categories" element={<BrowsePage />} />
              <Route path="/become-lender" element={<AboutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<AboutPage />} />
              <Route path="/privacy" element={<AboutPage />} />
              <Route path="/terms" element={<AboutPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/customer" element={<ProtectedRoute roles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
              <Route path="/customer/bookings" element={<ProtectedRoute roles={['customer']}><BookingsPage /></ProtectedRoute>} />
              <Route path="/customer/*" element={<ProtectedRoute roles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
              <Route path="/lender" element={<ProtectedRoute roles={['lender']}><LenderDashboard /></ProtectedRoute>} />
              <Route path="/lender/upload" element={<ProtectedRoute roles={['lender']}><UploadProductPage /></ProtectedRoute>} />
              <Route path="/lender/kyc" element={<ProtectedRoute roles={['lender']}><KYCPage /></ProtectedRoute>} />
              <Route path="/lender/*" element={<ProtectedRoute roles={['lender']}><LenderDashboard /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/*" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
