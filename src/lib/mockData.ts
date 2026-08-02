import { Product, Booking, Category, Notification } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Electronics', icon: '💻', productCount: 284, color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },
  { id: 'c2', name: 'Vehicles', icon: '🚗', productCount: 156, color: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300' },
  { id: 'c3', name: 'Cameras', icon: '📷', productCount: 98, color: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300' },
  { id: 'c4', name: 'Sports', icon: '⚽', productCount: 203, color: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300' },
  { id: 'c5', name: 'Tools', icon: '🔧', productCount: 167, color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300' },
  { id: 'c6', name: 'Furniture', icon: '🛋️', productCount: 89, color: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300' },
  { id: 'c7', name: 'Clothing', icon: '👗', productCount: 312, color: 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300' },
  { id: 'c8', name: 'Books', icon: '📚', productCount: 445, color: 'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1', name: 'Sony A7 III Camera', category: 'Cameras',
    description: 'Professional full-frame mirrorless camera. Perfect for events, weddings, and travel photography. Includes 24-70mm f/2.8 lens.',
    rentalPrice: 1200, rentalPeriod: 'day', securityDeposit: 8000,
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
              'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80'],
    location: 'Mumbai, Maharashtra', lenderId: 'u2',
    lender: { id: 'u2', name: 'Priya Patel', email: 'lender@demo.com', role: 'lender', isVerified: true, createdAt: '2024-01-01' },
    rating: 4.9, reviewCount: 47, status: 'approved',
    condition: 'like_new', deliveryAvailable: true, pickupAvailable: true, views: 1240, createdAt: '2024-03-01',
  },
  {
    id: 'p2', name: 'DJI Mavic 3 Pro Drone', category: 'Electronics',
    description: 'Flagship consumer drone with Hasselblad camera. Ideal for aerial photography, cinematography, and surveying.',
    rentalPrice: 2500, rentalPeriod: 'day', securityDeposit: 25000,
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80'],
    location: 'Bangalore, Karnataka', lenderId: 'u2',
    lender: { id: 'u2', name: 'Priya Patel', email: 'lender@demo.com', role: 'lender', isVerified: true, createdAt: '2024-01-01' },
    rating: 4.8, reviewCount: 32, status: 'approved',
    condition: 'new', deliveryAvailable: false, pickupAvailable: true, views: 980, createdAt: '2024-03-15',
  },
  {
    id: 'p3', name: 'Royal Enfield Classic 350', category: 'Vehicles',
    description: 'Iconic motorcycle for road trips. Well-maintained, serviced recently. Valid insurance & documents provided.',
    rentalPrice: 800, rentalPeriod: 'day', securityDeposit: 10000,
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'],
    location: 'Goa', lenderId: 'u2',
    lender: { id: 'u2', name: 'Priya Patel', email: 'lender@demo.com', role: 'lender', isVerified: true, createdAt: '2024-01-01' },
    rating: 4.7, reviewCount: 89, status: 'approved',
    condition: 'good', deliveryAvailable: false, pickupAvailable: true, views: 3200, createdAt: '2024-02-10',
  },
  {
    id: 'p4', name: 'MacBook Pro 16" M3', category: 'Electronics',
    description: 'Latest Apple MacBook Pro with M3 chip. 32GB RAM, 1TB SSD. Perfect for video editing, development, and design work.',
    rentalPrice: 1800, rentalPeriod: 'day', securityDeposit: 15000,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80'],
    location: 'Hyderabad, Telangana', lenderId: 'u2',
    lender: { id: 'u2', name: 'Priya Patel', email: 'lender@demo.com', role: 'lender', isVerified: true, createdAt: '2024-01-01' },
    rating: 4.9, reviewCount: 23, status: 'approved',
    condition: 'like_new', deliveryAvailable: true, pickupAvailable: true, views: 760, createdAt: '2024-04-01',
  },
  {
    id: 'p5', name: 'Camping Tent (6-Person)', category: 'Sports',
    description: 'Spacious 6-person dome tent. Waterproof, easy to set up. Includes rainfly and stakes.',
    rentalPrice: 350, rentalPeriod: 'day', securityDeposit: 2000,
    images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80'],
    location: 'Manali, Himachal Pradesh', lenderId: 'u2',
    rating: 4.6, reviewCount: 61, status: 'approved',
    condition: 'good', deliveryAvailable: false, pickupAvailable: true, views: 1560, createdAt: '2024-01-20',
  },
  {
    id: 'p6', name: 'Canon EOS R5 + 70-200mm', category: 'Cameras',
    description: 'Professional sports & wildlife photography kit. 45MP sensor, 8K video capability. Includes battery grip and extra batteries.',
    rentalPrice: 1500, rentalPeriod: 'day', securityDeposit: 12000,
    images: ['https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80'],
    location: 'Delhi, NCR', lenderId: 'u2',
    rating: 4.8, reviewCount: 39, status: 'approved',
    condition: 'like_new', deliveryAvailable: true, pickupAvailable: true, views: 890, createdAt: '2024-03-20',
  },
  {
    id: 'p7', name: 'Power Drill Set (Bosch)', category: 'Tools',
    description: 'Professional cordless drill + screwdriver set. 2 batteries, charger, and 40-piece bit kit included.',
    rentalPrice: 200, rentalPeriod: 'day', securityDeposit: 1500,
    images: ['https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80'],
    location: 'Pune, Maharashtra', lenderId: 'u2',
    rating: 4.5, reviewCount: 112, status: 'approved',
    condition: 'good', deliveryAvailable: true, pickupAvailable: true, views: 2100, createdAt: '2024-02-01',
  },
  {
    id: 'p8', name: 'Projector + 120" Screen', category: 'Electronics',
    description: '4K laser projector with 120-inch motorized screen. Perfect for movie nights, presentations, and events.',
    rentalPrice: 900, rentalPeriod: 'day', securityDeposit: 5000,
    images: ['https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80'],
    location: 'Chennai, Tamil Nadu', lenderId: 'u2',
    rating: 4.7, reviewCount: 55, status: 'approved',
    condition: 'like_new', deliveryAvailable: true, pickupAvailable: true, views: 1340, createdAt: '2024-03-05',
  },
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1', productId: 'p1', customerId: 'u1', lenderId: 'u2',
    product: MOCK_PRODUCTS[0],
    startDate: '2024-07-15', endDate: '2024-07-17',
    totalAmount: 2400, securityDeposit: 8000,
    status: 'completed', paymentStatus: 'paid', createdAt: '2024-07-10',
  },
  {
    id: 'b2', productId: 'p3', customerId: 'u1', lenderId: 'u2',
    product: MOCK_PRODUCTS[2],
    startDate: '2024-08-01', endDate: '2024-08-05',
    totalAmount: 3200, securityDeposit: 10000,
    status: 'active', paymentStatus: 'paid', createdAt: '2024-07-28',
  },
  {
    id: 'b3', productId: 'p4', customerId: 'u1', lenderId: 'u2',
    product: MOCK_PRODUCTS[3],
    startDate: '2024-08-10', endDate: '2024-08-12',
    totalAmount: 3600, securityDeposit: 15000,
    status: 'confirmed', paymentStatus: 'paid', createdAt: '2024-08-01',
  },
];

export const LENDER_BOOKINGS: Booking[] = [
  { ...MOCK_BOOKINGS[0], customer: { id: 'u1', name: 'Arjun Sharma', email: 'customer@demo.com', role: 'customer', isVerified: true, createdAt: '2024-01-01' } },
  { ...MOCK_BOOKINGS[1], customer: { id: 'u1', name: 'Arjun Sharma', email: 'customer@demo.com', role: 'customer', isVerified: true, createdAt: '2024-01-01' } },
  {
    id: 'b4', productId: 'p2', customerId: 'u4', lenderId: 'u2',
    product: MOCK_PRODUCTS[1],
    customer: { id: 'u4', name: 'Kiran Reddy', email: 'kiran@demo.com', role: 'customer', isVerified: true, createdAt: '2024-01-01' },
    startDate: '2024-08-05', endDate: '2024-08-07',
    totalAmount: 5000, securityDeposit: 25000,
    status: 'pending', paymentStatus: 'pending', createdAt: '2024-08-02',
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'u1', title: 'Booking Confirmed', message: 'Your booking for Sony A7 III Camera is confirmed for Jul 15-17.', type: 'booking', read: false, createdAt: '2024-07-10T10:00:00Z' },
  { id: 'n2', userId: 'u1', title: 'Payment Successful', message: '₹10,400 paid for Royal Enfield rental + deposit.', type: 'payment', read: false, createdAt: '2024-07-28T14:30:00Z' },
  { id: 'n3', userId: 'u1', title: 'Return Reminder', message: 'Please return the Royal Enfield by tomorrow 6 PM.', type: 'booking', read: true, createdAt: '2024-08-04T09:00:00Z' },
];

export const REVENUE_DATA = [
  { month: 'Jan', revenue: 12400, bookings: 18 },
  { month: 'Feb', revenue: 18900, bookings: 27 },
  { month: 'Mar', revenue: 15600, bookings: 22 },
  { month: 'Apr', revenue: 24300, bookings: 35 },
  { month: 'May', revenue: 28100, bookings: 41 },
  { month: 'Jun', revenue: 31500, bookings: 45 },
  { month: 'Jul', revenue: 38200, bookings: 54 },
  { month: 'Aug', revenue: 42800, bookings: 61 },
];

export const ADMIN_STATS = {
  totalUsers: 12847,
  totalProducts: 4523,
  totalBookings: 28941,
  totalRevenue: 8924500,
  pendingKYC: 47,
  pendingProducts: 23,
  activeBookings: 892,
  monthlyRevenue: 1240000,
};
