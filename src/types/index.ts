export type UserRole = 'customer' | 'lender' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  kycStatus?: 'pending' | 'approved' | 'rejected' | 'not_submitted';
  isVerified: boolean;
  createdAt: string;
  walletBalance?: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  rentalPrice: number;
  rentalPeriod: 'hour' | 'day' | 'week' | 'month';
  securityDeposit: number;
  images: string[];
  location: string;
  lenderId: string;
  lender?: User;
  rating: number;
  reviewCount: number;
  status: 'pending' | 'approved' | 'rejected' | 'rented' | 'inactive';
  condition: 'new' | 'like_new' | 'good' | 'fair';
  deliveryAvailable: boolean;
  pickupAvailable: boolean;
  views: number;
  createdAt: string;
}

export interface Booking {
  id: string;
  productId: string;
  product?: Product;
  customerId: string;
  customer?: User;
  lenderId: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  securityDeposit: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled' | 'disputed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
  color: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'booking' | 'payment' | 'approval' | 'system';
  read: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalBookings: number;
  activeListings: number;
  avgRating: number;
  revenueGrowth: number;
  bookingsGrowth: number;
}
