export interface Property {
  id: string;
  title: string;
  type: 'studio' | 'apartment' | 'villa' | 'land' | 'house';
  status: 'rent' | 'sale';
  price: number;
  city: string;
  neighborhood: string;
  address: string;
  latitude: number;
  longitude: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  description: string;
  images: string[];
  amenities: string[];
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  createdAt: string;
  isAvailable: boolean;
}

export interface Visit {
  id: string;
  propertyId: string;
  userId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
}

export interface Application {
  id: string;
  propertyId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  documents: string[];
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
}

export interface Payment {
  id: string;
  propertyId: string;
  userId: string;
  amount: number;
  type: 'deposit' | 'rent' | 'reservation';
  method: 'mtn_momo' | 'orange_money' | 'card';
  status: 'pending' | 'completed' | 'failed';
  date: string;
  receiptUrl?: string;
}