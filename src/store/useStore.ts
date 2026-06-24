import { create } from 'zustand';
import { Booking } from '../types';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  joinDate: string;
}

export interface Review {
  id: string;
  serviceId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

interface StoreState {
  bookings: Booking[];
  reviews: Review[];
  userProfile: UserProfile;
  isAuthenticated: boolean;
  hasUsedFirstOrderDiscount: boolean;
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  cancelAllBookings: () => void;
  addReview: (review: Review) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  login: () => void;
  logout: () => void;
}

export const useStore = create<StoreState>((set) => ({
  bookings: [
    {
      id: 'B-1001',
      customerName: 'Alice Walker',
      phone: '9876543210',
      email: 'alice@example.com',
      address: '123 Palm Grove, Sector 4',
      serviceId: 'w3',
      date: '2023-11-20',
      time: '14:00',
      status: 'Cancelled',
      totalCost: 3499
    }
  ],
  reviews: [
    {
      id: 'R-1',
      serviceId: 'w1',
      userName: 'Alice Walker',
      rating: 5,
      comment: 'Excellent service! The professional was very polite.',
      date: '2023-10-15',
    }
  ],
  userProfile: {
    name: 'Alice Walker',
    email: 'alice@example.com',
    phone: '+91 98765 43210',
    address: '123 Palm Grove, Sector 4, Bangalore',
    joinDate: 'Jan 2023',
  },
  isAuthenticated: false,
  hasUsedFirstOrderDiscount: false,
  addBooking: (booking) => set((state) => ({ 
    bookings: [...state.bookings, booking],
    hasUsedFirstOrderDiscount: true 
  })),
  updateBookingStatus: (id, status) => set((state) => ({
    bookings: state.bookings.map(b => b.id === id ? { ...b, status } : b)
  })),
  cancelAllBookings: () => set((state) => ({
    bookings: state.bookings.map(b => (b.status === 'Pending' || b.status === 'Confirmed') ? { ...b, status: 'Cancelled' as const } : b)
  })),
  addReview: (review) => set((state) => ({
    reviews: [...state.reviews, review]
  })),
  updateUserProfile: (profile) => set((state) => ({
    userProfile: { ...state.userProfile, ...profile }
  })),
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false })
}));

