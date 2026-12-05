export type PowertrainType = 'Hybrid' | 'Gasoline' | 'Electric';

export interface VehicleSpecs {
  engine: string;
  horsepower: string;
  acceleration: string;
  topSpeed: string;
  drivetrain: string;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  category: string;
  powertrain: PowertrainType;
  bodyType: string;
  description: string;
  specs: VehicleSpecs;
  image: string;
  priceLabel: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  vehicleId: string;
  message: string;
}

export interface EnquiryFormErrors {
  name?: string;
  email?: string;
  vehicleId?: string;
  message?: string;
}
