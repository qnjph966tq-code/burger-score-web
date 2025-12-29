# Burger Score Web

A React-based social platform for burger fanatics to review and discover local burger places. Users can score restaurants based on taste, texture, and visual presentation, upload burger images, and find nearby restaurants.

## Project Overview

This is a high-quality React application built with a focus on:

- **Code Quality**: TypeScript, ESLint, Prettier, comprehensive testing
- **Accessibility**: WCAG 2.1 AA compliance, semantic HTML, keyboard navigation
- **Best Practices**: Component-based architecture, proper error handling, responsive design

## Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Modern web browser

### Installation

```bash
# Install dependencies
npm install

# Initialize MSW service worker (required for API mocking in development)
npx msw init public/ --save

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## Project Structure

```
burger-score-web/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header/
│   │   ├── ScoreInput/
│   │   ├── ImageUpload/
│   │   ├── RestaurantCard/
│   │   ├── ReviewCard/
│   │   ├── LoadingSpinner/
│   │   └── ErrorMessage/
│   ├── pages/               # Page components
│   │   ├── RestaurantsPage/
│   │   ├── ReviewsPage/
│   │   ├── SubmitReviewPage/
│   │   └── RestaurantDetailsPage/
│   ├── services/            # API service layer
│   │   └── api.ts
│   ├── hooks/               # Custom React hooks
│   │   └── useGeolocation.ts
│   ├── utils/               # Utility functions
│   │   ├── validation.ts
│   │   ├── scoreColors.ts
│   │   └── openingHours.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── test/                # Test setup
│   │   └── setup.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Application entry point
│   └── App.css              # Global styles
├── docs/                    # Documentation
│   ├── architecture.md      # Architecture documentation
│   └── c4-diagrams.md       # C4 model diagrams
├── public/                  # Static assets
└── index.html               # HTML template
```

## Testing

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Accessibility Testing

The project includes comprehensive accessibility tests using `axe-core` and `@axe-core/react`. These tests verify:

- WCAG 2.1 AA compliance
- Semantic HTML structure
- ARIA attributes and roles
- Keyboard navigation
- Screen reader compatibility
- Form accessibility

Accessibility tests are located alongside component tests with the `.a11y.test.tsx` suffix. Run all tests (including a11y) with:

```bash
npm test
```

## Development Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint errors
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # TypeScript type checking

# Testing
npm test                 # Run tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Run tests with coverage
```

## Architecture

### Technology Stack

- **React 18**: UI library with hooks
- **TypeScript**: Type safety and better developer experience
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **Vitest**: Unit testing framework
- **Testing Library**: Component testing utilities

### Key Features

1. **Component-Based Architecture**: Reusable, testable components
2. **Type Safety**: Full TypeScript coverage
3. **Accessibility**: WCAG 2.1 AA compliant
4. **Responsive Design**: Works on mobile and desktop
5. **Error Handling**: Comprehensive error states and messages
6. **Form Validation**: Client-side validation with accessible error messages

### API Integration

The application integrates with **Burger Backend 1.0™** through a centralized API service. The API service is stubbed for demonstration purposes but includes:

- Restaurant data fetching
- Review submission
- Image upload
- Error handling

To configure the API endpoint, set the `VITE_API_BASE_URL` environment variable:

```bash
VITE_API_BASE_URL=http://localhost:3000/api
```

## C4 Model Diagrams

The architecture is documented using the C4 model:

- **Context Diagram**: Shows the system and its relationships with users and external systems
- **Container Diagram**: Shows the high-level technical building blocks

See [docs/c4-diagrams.md](./docs/c4-diagrams.md) for detailed diagrams.

## Cloud Deployment

### AWS Deployment

1. Build the application:

   ```bash
   npm run build
   ```

2. Upload `dist/` folder to S3 bucket
3. Configure S3 bucket for static website hosting
4. Set up CloudFront distribution for CDN
5. Configure API Gateway for backend integration

### Azure Deployment

1. Build the application:

   ```bash
   npm run build
   ```

2. Deploy to Azure Static Web Apps
3. Configure custom domain and SSL
4. Set up Azure API Management for backend integration

## Security & Privacy Considerations

### Security

- **Input Validation**: Client-side validation with server-side validation required
- **XSS Prevention**: React's built-in escaping
- **HTTPS Only**: All API calls use HTTPS
- **File Upload Restrictions**: Type and size validation
- **CORS**: Properly configured on backend

### Privacy

- **Geolocation**: User permission required, clear consent
- **Data Collection**: Transparent about data usage
- **GDPR Compliance**: Considerations for user data handling
- **No Sensitive Storage**: No sensitive data in localStorage

## Accessibility

The application follows Web Content Accessibility Guidelines (WCAG) 2.1 AA standards:

- ✅ Semantic HTML5 elements
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Focus management
- ✅ Color contrast compliance
- ✅ Screen reader support
- ✅ Accessible error messages
- ✅ Form labels and descriptions

## Scalability Considerations

### Frontend Scalability

- **Code Splitting**: Route-based code splitting
- **Lazy Loading**: Images loaded on demand
- **CDN**: Static assets served via CDN
- **Caching**: Browser caching for static assets

### Potential Bottlenecks & Solutions

1. **API Calls**: Implement request caching (React Query/SWR)
2. **Image Loading**: Image optimization and lazy loading
3. **Bundle Size**: Code splitting and tree shaking

## Key Components

### Pages

- **RestaurantsPage**: Displays nearby restaurants using geolocation
- **ReviewsPage**: Shows all burger reviews
- **SubmitReviewPage**: Form for submitting new reviews
- **RestaurantDetailsPage**: Displays restaurant details, opening hours, and reviews

### Reusable Components

- **ScoreInput**: Accessible score selection (1-5)
- **ScoreDisplay**: Score display with color-coded backgrounds
- **ImageUpload**: File upload with preview
- **RestaurantCard**: Restaurant information card
- **ReviewCard**: Review display card
- **LoadingSpinner**: Loading state indicator
- **ErrorMessage**: Accessible error display

## Styling

- CSS Modules approach (component-scoped styles)
- Responsive design with mobile-first approach
- Accessible color contrast
- Focus indicators for keyboard navigation

## Code Quality

- **TypeScript**: Strict mode enabled
- **ESLint**: Code quality and accessibility rules
- **Prettier**: Consistent code formatting
- **Testing**: Unit tests for components and utilities
- **Type Checking**: Full TypeScript coverage

## Known Limitations & Future Enhancements

### Current Limitations

- Backend API is stubbed (requires actual backend implementation)
- No user authentication (to be implemented by backend)
- No real-time updates
- Limited error recovery mechanisms

### Future Enhancements

- State management library (Redux/Zustand) for complex state
- React Query for better data fetching and caching
- Progressive Web App (PWA) capabilities
- Offline support with service workers
- Real-time updates via WebSocket
- Advanced search and filtering
- User authentication and profiles
- Image optimization pipeline

## Documentation

- [Architecture Documentation](./docs/architecture.md)
- [C4 Model Diagrams](./docs/c4-diagrams.md)

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow ESLint rules
- Format code with Prettier
- Write tests for new components
- Use semantic HTML
- Ensure accessibility compliance

## License

This project is created for interview purposes.
