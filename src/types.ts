export type VehicleCategory = 'Hypercar' | 'Ultra-Luxury Sedan' | 'Supercar' | 'Grand Tourer' | 'Electric Pickup';
export type PowertrainType = 'Hybrid' | 'Petrol' | 'All-Electric';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  powertrainType: PowertrainType;
  engine: string;
  horsepower: number;
  acceleration: string; // 0-100 km/h or 0-60 mph
  topSpeed: string;
  transmission: string;
  drivetrain: string;
  priceNote: string;
  estimatedValue: number; // For sorting
  availability: 'Available for Commission' | 'Allocated - Enquire' | 'Immediate Delivery' | 'Collector Reservation';
  images: string[];
  description: string;
  keyFeatures: string[];
}

export interface EnquiryData {
  fullName: string;
  email: string;
  phone: string;
  vehicleId: string;
  message: string;
  preferredContact: 'email' | 'phone';
}
