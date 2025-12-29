# Architecture Documentation

## Overview

Burger Score Web is a React-based single-page application (SPA) designed to be accessible, scalable, and maintainable. The application follows modern web development best practices with a focus on code quality, accessibility, and semantic HTML.

## C4 Model Diagrams

The system architecture is documented using the C4 model, which provides multiple levels of abstraction:

- **Context Diagram**: Shows the system and its relationships with users and external systems
- **Container Diagram**: Shows the high-level technical building blocks and deployment architecture

For detailed C4 diagrams with full descriptions and explanations, see [C4 Model Diagrams](./c4-diagrams.md).

**Key Architectural Elements:**

- **End Users**: Burger enthusiasts using the web application
- **Burger Backend 1.0**: Microservices backend providing REST APIs (Reviews, Restaurants, Images, Location, Users, and Authentication services)
- **Cloud Storage**: Object storage for burger images (S3/Azure Blob)

## Technology Stack

### Frontend

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **Vitest**: Unit testing
- **Testing Library**: Component testing

### Development Tools

- **ESLint**: Code linting with accessibility rules
- **Prettier**: Code formatting
- **TypeScript**: Static type checking

## Architecture Decisions

### 1. Single Page Application (SPA)

**Decision**: Use React Router for client-side routing
**Rationale**:

- Fast navigation without full page reloads
- Better user experience
- Easier state management
- Suitable for cloud deployment (static hosting)

### 2. Component-Based Architecture

**Decision**: Organize code into reusable components
**Rationale**:

- Maintainability and reusability
- Easier testing
- Clear separation of concerns

### 3. TypeScript

**Decision**: Use TypeScript for type safety
**Rationale**:

- Catch errors at compile time
- Better IDE support
- Improved code documentation
- Easier refactoring

### 4. Accessibility First

**Decision**: Implement WCAG 2.1 AA compliance
**Rationale**:

- Legal compliance
- Better user experience for all users
- SEO benefits
- Professional standard

### 5. API Service Layer

**Decision**: Centralized API service with error handling
**Rationale**:

- Single point of API interaction
- Consistent error handling
- Easier to mock for testing
- Future-proof for backend changes

## Cloud Deployment Architecture

### Recommended: AWS

```
┌─────────────────────────────────────────────────────────────┐
│                      CloudFront CDN                         │
│              (Global Content Delivery)                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    S3 Bucket                                │
│              (Static Website Hosting)                       │
│  - index.html                                               │
│  - JavaScript bundles                                       │
│  - CSS files                                                │
│  - Images/assets                                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  API Gateway                                │
│              (Backend Integration)                          │
└─────────────────────────────────────────────────────────────┘
```

### Alternative: Azure

```
┌─────────────────────────────────────────────────────────────┐
│                  Azure Front Door                           │
│              (Global Load Balancer)                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Azure Static Web Apps                          │
│              (Static Website Hosting)                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Azure API Management                           │
│              (Backend Integration)                          │
└─────────────────────────────────────────────────────────────┘
```

## Image Upload Architecture

### Direct S3 Upload with Pre-signed URLs

The application uses a direct-to-S3 upload pattern for optimal performance:

1. **Client requests pre-signed URL**: When user selects an image, the frontend requests a pre-signed S3 URL from the API
2. **API returns pre-signed URL**: Backend generates a time-limited pre-signed URL for direct S3 upload
3. **Direct S3 upload**: Client uploads the image directly to S3 using the pre-signed URL (bypasses API server)
4. **Review submission**: Client submits review with the S3 image URL (no image data sent to API)

**Benefits:**

- **Performance**: Images don't go through API server, reducing load
- **Scalability**: S3 handles large file uploads efficiently
- **Cost**: Reduces API server bandwidth and processing
- **Speed**: Direct upload is faster than proxying through API

**Security:**

- Pre-signed URLs are time-limited (typically 1 hour)
- Backend controls which files can be uploaded (file type, size validation)
- S3 bucket policies restrict access appropriately

## Authentication & Authorization

### Current State

The backend includes an authentication service, but it is currently **disabled for demo purposes**. As a result:

- All API endpoints are publicly accessible without authentication
- Authentication service exists but is not actively enforcing authentication/authorization
- No user authentication or session management is currently enforced
- No authorization checks or role-based access control are active
- Token-based or session-based security mechanisms are available but disabled

### Implications

- The application currently operates in an open, unauthenticated mode for demonstration
- All users have equal access to all features and data
- User identification relies solely on client-side mechanisms (e.g., browser storage) without server-side validation
- The authentication service can be enabled when needed for production use

### Service Capabilities

When enabled, the authentication service provides:

- User registration, login, and session management
- Token-based authentication (JWT) or session-based authentication
- Authorization middleware for protected endpoints
- User identity verification for review submissions and data modifications

## Security Considerations

### 1. Input Validation

- Client-side validation for UX
- Server-side validation required (backend responsibility)
- File upload restrictions (type, size)
- XSS prevention through React's built-in escaping

### 2. API Security

- HTTPS only
- CORS configuration on backend
- **Authentication/Authorization**: The backend includes an authentication service, but it is currently disabled for demo purposes. All API endpoints are publicly accessible without authentication or authorization checks. The service can be enabled when needed for production use.
- Rate limiting (backend responsibility)

### 3. Privacy

- Geolocation permission handling
- Clear user consent for data collection
- GDPR compliance considerations
- No sensitive data stored in localStorage

## Scalability Considerations

### Frontend Scalability

- **Code Splitting**: Route-based code splitting with React Router
- **Lazy Loading**: Images loaded on demand
- **CDN**: Static assets served via CDN
- **Caching**: Browser caching for static assets

### Potential Bottlenecks

1. **API Calls**:
   - Solution: Implement request caching
   - Solution: Use React Query or SWR for data fetching
2. **Image Loading**:
   - Solution: Image optimization and lazy loading
   - Solution: Use image CDN with transformations
3. **Bundle Size**:
   - Solution: Code splitting (already implemented)
   - Solution: Tree shaking
   - Solution: Dynamic imports for heavy components

### Backend Integration Scalability

- API Gateway for rate limiting and caching
- Load balancing for backend services
- Database optimization (backend responsibility)
- Caching layer (Redis/Memcached) for frequently accessed data

## Testing Strategy

### Unit Tests ✅

- Component rendering (ScoreInput, RestaurantCard, ReviewCard)
- Utility functions (validation, scoreColors, openingHours)
- Validation logic

### Accessibility Tests ✅

- Automated accessibility testing using axe-core
- WCAG 2.1 AA compliance verification
- All components and pages have accessibility test coverage

See [Accessibility Testing Guide](./a11y-testing.md) for detailed information about accessibility testing setup and coverage.

### Integration Tests (Future)

- API service layer - Testing API calls with MSW handlers
- Form submission flow - End-to-end form submission with API integration
- Navigation - Routing between pages and link navigation

### E2E Tests (Future)

- Complete user journeys
- Cross-browser testing

## Future Enhancements

1. **State Management**: Redux or Zustand for complex state
2. **Data Fetching**: React Query for better data management
3. **PWA**: Progressive Web App capabilities
4. **Offline Support**: Service workers for offline functionality
5. **Real-time Updates**: WebSocket integration for live reviews
6. **Advanced Filtering**: Search and filter capabilities
7. **User Authentication**: Login/signup functionality
8. **Image Optimization**: Automatic image compression and formats
