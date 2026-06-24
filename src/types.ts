export type ServiceCategory = 'Women' | 'Men' | 'Children' | 'Senior Citizens';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string; // e.g., '60 mins'
  price: number;
  rating: number;
  image: string;
  isPremium?: boolean;
}

export interface PackageConfig {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  type: 'Basic' | 'Premium' | 'Luxury';
}

export interface Professional {
  id: string;
  name: string;
  experience: string;
  rating: number;
  specialization: string[];
  languages: string[];
  verified: boolean;
  image: string;
}

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  serviceId: string;
  date: string;       // YYYY-MM-DD
  time: string;       // HH:MM
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  professionalId?: string;
  totalCost: number;
}
