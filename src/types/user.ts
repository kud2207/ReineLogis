export type UserRole = 'tenant' | 'owner' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  city?: string;
  createdAt: string;
  isVerified: boolean;
}

export interface OwnerProfile extends User {
  role: 'owner';
  agencyName?: string;
  agencyAddress?: string;
  propertiesCount: number;
  rating: number;
  totalRentals: number;
}

export interface TenantProfile extends User {
  role: 'tenant';
  savedProperties: string[];
  applicationsCount: number;
}