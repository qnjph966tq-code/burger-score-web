import { http, HttpResponse } from 'msw';
import { mockRestaurants } from '../mockData/restaurants';
import { mockReviews } from '../mockData/reviews';

export const handlers = [
  // Get nearby restaurants
  http.get('*/api/restaurants/nearby', () => {
    return HttpResponse.json(mockRestaurants);
  }),

  // Get all restaurants
  http.get('*/api/restaurants', () => {
    return HttpResponse.json(mockRestaurants);
  }),

  // Get specific restaurant by ID
  http.get('*/api/restaurants/:id', ({ params }) => {
    const restaurant = mockRestaurants.find(r => r.id === params.id);
    if (restaurant) {
      return HttpResponse.json(restaurant);
    }
    return HttpResponse.json(
      { message: 'Restaurant not found' },
      { status: 404 }
    );
  }),

  // Get reviews for a restaurant
  http.get('*/api/restaurants/:id/reviews', ({ params }) => {
    const restaurantReviews = mockReviews.filter(
      r => r.restaurantId === params.id
    );
    return HttpResponse.json(restaurantReviews);
  }),

  // Get all reviews
  http.get('*/api/reviews', () => {
    return HttpResponse.json(mockReviews);
  }),

  // Get pre-signed URL for S3 upload
  http.get('*/api/images/presigned-url', ({ request }) => {
    const url = new URL(request.url);
    const fileName = url.searchParams.get('fileName') || 'image.jpg';

    // Generate a mock pre-signed URL and final image URL
    const imageId = `img-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const finalImageUrl = `https://burger-images.s3.amazonaws.com/${imageId}/${fileName}`;
    const presignedUrl = `https://burger-images.s3.amazonaws.com/${imageId}/${fileName}?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=mock&X-Amz-Date=${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}&X-Amz-Expires=3600&X-Amz-SignedHeaders=host&X-Amz-Signature=mock`;

    return HttpResponse.json({
      uploadUrl: presignedUrl,
      imageUrl: finalImageUrl,
      expiresIn: 3600,
    });
  }),

  // In production, this would be the actual S3 endpoint
  http.put('https://burger-images.s3.amazonaws.com/*', async () => {
    // Simulate successful S3 upload
    return HttpResponse.json(null, { status: 200 });
  }),

  // Submit a new review
  http.post('*/api/reviews', async ({ request }) => {
    const body = await request.json();

    if (!body || typeof body !== 'object') {
      return HttpResponse.json(
        { message: 'Invalid request body' },
        { status: 400 }
      );
    }

    const restaurant = mockRestaurants.find(r => r.id === body.restaurantId);

    const newReview = {
      id: `review-${Date.now()}`,
      restaurantId: body.restaurantId,
      restaurantName: restaurant?.name || 'Unknown Restaurant',
      userId: 'user-mock',
      userName: 'Test User',
      tasteScore: body.tasteScore,
      textureScore: body.textureScore,
      visualScore: body.visualScore,
      comment: body.comment || '',
      imageUrl: body.imageUrl,
      createdAt: new Date().toISOString(),
    };

    return HttpResponse.json(newReview, { status: 201 });
  }),
];
