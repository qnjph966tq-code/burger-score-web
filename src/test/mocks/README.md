# API Mocking with MSW

This directory contains Mock Service Worker (MSW) setup for intercepting API requests in tests and returning mock data.

## How It Works

MSW intercepts `fetch` requests at the network level, so your actual API service code runs without modification. This provides more realistic testing compared to mocking the service directly.

## Files

- **`handlers.ts`**: Defines HTTP request handlers that return mock data
- **`server.ts`**: Sets up the MSW server for Node.js (used in Vitest tests)

## Mock Data

Mock data is imported from `../mockData/`:

- `mockRestaurants` - Array of restaurant data
- `mockReviews` - Array of review data

## API Endpoints Mocked

- `GET /api/restaurants` - Returns all restaurants
- `GET /api/restaurants/nearby` - Returns nearby restaurants
- `GET /api/restaurants/:id` - Returns specific restaurant
- `GET /api/restaurants/:id/reviews` - Returns reviews for a restaurant
- `GET /api/reviews` - Returns all reviews
- `POST /api/reviews` - Creates a new review
- `GET /api/images/presigned-url` - Gets pre-signed URL for direct S3 upload
- `PUT https://burger-images.s3.amazonaws.com/*` - Direct S3 upload (mocked)

## Usage in Tests

No special setup needed! The MSW server is automatically started in `test/setup.ts`. All tests will automatically use the mocked API responses.

## Customizing Mock Responses

To override a handler in a specific test:

```typescript
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';

it('handles error response', async () => {
  server.use(
    http.get('http://localhost:3000/api/restaurants', () => {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    })
  );

  // Your test code
});
```

## Benefits

1. **Realistic Testing**: Tests the actual API service code
2. **Network-Level Interception**: Works with any HTTP client
3. **Easy to Maintain**: Centralized mock data and handlers
4. **Flexible**: Can override handlers per test if needed
