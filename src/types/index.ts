export interface BurgerReview {
  id: string;
  restaurantId: string;
  restaurantName: string;
  userId: string;
  userName: string;
  tasteScore: number;
  textureScore: number;
  visualScore: number;
  comment?: string;
  imageUrl?: string;
  createdAt: string;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  openingHours: OpeningHours;
  phoneNumber?: string;
  website?: string;
  averageScore?: number;
}

export interface OpeningHours {
  monday?: DayHours;
  tuesday?: DayHours;
  wednesday?: DayHours;
  thursday?: DayHours;
  friday?: DayHours;
  saturday?: DayHours;
  sunday?: DayHours;
}

export interface DayHours {
  open?: string; // Format: "HH:mm"
  close?: string; // Format: "HH:mm"
  closed?: boolean;
}

export interface ReviewFormData {
  restaurantId: string;
  tasteScore: number;
  textureScore: number;
  visualScore: number;
  comment: string;
  imageFile?: File;
}

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

export interface PresignedUploadUrl {
  uploadUrl: string; // Pre-signed S3 URL for direct upload
  imageUrl: string; // Final URL where the image will be accessible after upload
  expiresIn: number; // URL expiration time in seconds
}
