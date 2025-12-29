import type {
  BurgerReview,
  Restaurant,
  ReviewFormData,
  ApiError,
  PresignedUploadUrl,
} from '@/types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

/**
 * API service for interacting with Burger Backend 1.0
 * This is a stubbed implementation for demonstration purposes
 */
class ApiService {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        const error: ApiError = await response.json().catch(() => ({
          message: `HTTP error! status: ${response.status}`,
          statusCode: response.status,
        }));
        throw error;
      }

      return response.json();
    } catch (error) {
      if (error instanceof TypeError) {
        throw {
          message:
            'Unable to connect to the server. Please check your connection.',
          code: 'NETWORK_ERROR',
        } as ApiError;
      }
      throw error;
    }
  }

  /**
   * Get nearby restaurants with burgers on the menu
   */
  async getNearbyRestaurants(
    latitude: number,
    longitude: number,
    radiusKm: number = 5
  ): Promise<Restaurant[]> {
    return this.request<Restaurant[]>(
      `/restaurants/nearby?lat=${latitude}&lng=${longitude}&radius=${radiusKm}`
    );
  }

  /**
   * Get all restaurants
   */
  async getRestaurants(): Promise<Restaurant[]> {
    return this.request<Restaurant[]>('/restaurants');
  }

  /**
   * Get a specific restaurant by ID
   */
  async getRestaurant(id: string): Promise<Restaurant> {
    return this.request<Restaurant>(`/restaurants/${id}`);
  }

  /**
   * Get reviews for a restaurant
   */
  async getRestaurantReviews(restaurantId: string): Promise<BurgerReview[]> {
    return this.request<BurgerReview[]>(`/restaurants/${restaurantId}/reviews`);
  }

  /**
   * Get all reviews
   */
  async getReviews(): Promise<BurgerReview[]> {
    return this.request<BurgerReview[]>('/reviews');
  }

  /**
   * Submit a new burger review
   * Note: Image should already be uploaded to S3 via uploadImageToS3
   * The imageUrl should be included in the review data
   */
  async submitReview(
    formData: ReviewFormData & { imageUrl?: string }
  ): Promise<BurgerReview> {
    return this.request<BurgerReview>('/reviews', {
      method: 'POST',
      body: JSON.stringify({
        restaurantId: formData.restaurantId,
        tasteScore: formData.tasteScore,
        textureScore: formData.textureScore,
        visualScore: formData.visualScore,
        comment: formData.comment,
        imageUrl: formData.imageUrl, // S3 URL from direct upload
      }),
    });
  }

  /**
   * Get a pre-signed URL for direct S3 upload
   * This allows the client to upload directly to S3 without going through the API
   * @param fileName - Name of the file to upload
   * @param fileType - MIME type of the file
   * @returns Pre-signed URL and final image URL
   */
  async getPresignedUploadUrl(
    fileName: string,
    fileType: string
  ): Promise<PresignedUploadUrl> {
    return this.request<PresignedUploadUrl>(
      `/images/presigned-url?fileName=${encodeURIComponent(fileName)}&fileType=${encodeURIComponent(fileType)}`
    );
  }

  /**
   * Upload image directly to S3 using a pre-signed URL
   * This bypasses the API server for better performance and scalability
   * @param file - File to upload
   * @param presignedUrl - Pre-signed S3 URL from getPresignedUploadUrl
   * @returns Promise that resolves when upload is complete
   */
  async uploadImageToS3(file: File, presignedUrl: string): Promise<void> {
    try {
      const response = await fetch(presignedUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to upload image to S3: ${response.statusText}`);
      }
    } catch (error) {
      if (error instanceof TypeError) {
        throw {
          message: 'Unable to upload image. Please check your connection.',
          code: 'NETWORK_ERROR',
        } as ApiError;
      }
      throw error;
    }
  }
}

export const apiService = new ApiService();
