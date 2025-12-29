import type { Restaurant } from '@/types';

export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Burger Palace',
    address: '123 Main St, City',
    latitude: 40.7128,
    longitude: -74.006,
    openingHours: {
      monday: { open: '10:00', close: '22:00' },
      tuesday: { open: '10:00', close: '22:00' },
      wednesday: { open: '10:00', close: '22:00' },
      thursday: { open: '10:00', close: '22:00' },
      friday: { open: '10:00', close: '23:00' },
      saturday: { open: '11:00', close: '23:00' },
      sunday: { open: '11:00', close: '21:00' },
    },
    phoneNumber: '+1-555-0123',
    website: 'https://burgerpalace.example.com',
    averageScore: 4.5,
  },
  {
    id: '2',
    name: 'The Burger Joint',
    address: '456 Oak Avenue, City',
    latitude: 40.7589,
    longitude: -73.9851,
    openingHours: {
      monday: { open: '11:00', close: '21:00' },
      tuesday: { open: '11:00', close: '21:00' },
      wednesday: { open: '11:00', close: '21:00' },
      thursday: { open: '11:00', close: '21:00' },
      friday: { open: '11:00', close: '22:00' },
      saturday: { open: '12:00', close: '22:00' },
      sunday: { closed: true },
    },
    phoneNumber: '+1-555-0456',
    averageScore: 4.2,
  },
  {
    id: '3',
    name: 'Gourmet Burger Co.',
    address: '789 Pine Street, City',
    latitude: 40.7505,
    longitude: -73.9934,
    openingHours: {
      monday: { open: '12:00', close: '20:00' },
      tuesday: { open: '12:00', close: '20:00' },
      wednesday: { open: '12:00', close: '20:00' },
      thursday: { open: '12:00', close: '20:00' },
      friday: { open: '12:00', close: '21:00' },
      saturday: { open: '12:00', close: '21:00' },
      sunday: { open: '12:00', close: '20:00' },
    },
    website: 'https://gourmetburger.example.com',
    averageScore: 4.8,
  },
];

export const mockRestaurant: Restaurant = mockRestaurants[0];

export const mockRestaurantMinimal: Restaurant = {
  id: '4',
  name: 'Simple Burger',
  address: '321 Elm Street, City',
  latitude: 40.7282,
  longitude: -73.9942,
  openingHours: {
    monday: { open: '10:00', close: '22:00' },
  },
};
