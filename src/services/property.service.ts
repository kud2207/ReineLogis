import { Property } from '@/src/types/property';
import houses from '@/src/constants/houses';

export const PropertyService = {
  getAll: async (): Promise<Property[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return houses;
  },

  getById: async (id: string): Promise<Property | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return houses.find((h) => h.id === id);
  },

  search: async (filters: {
    city?: string;
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    minBedrooms?: number;
  }): Promise<Property[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return houses.filter((property) => {
      if (filters.city && property.city !== filters.city) return false;
      if (filters.type && property.type !== filters.type) return false;
      if (filters.minPrice && property.price < filters.minPrice) return false;
      if (filters.maxPrice && property.price > filters.maxPrice) return false;
      if (filters.minBedrooms && property.bedrooms < filters.minBedrooms) return false;
      return true;
    });
  },

  create: async (property: Omit<Property, 'id' | 'createdAt'>): Promise<Property> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newProperty: Property = {
      ...property,
      id: `prop${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    houses.push(newProperty);
    return newProperty;
  },
};