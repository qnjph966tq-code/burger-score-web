# C4 Model Diagrams

This document contains the detailed Context and Container diagrams for the Burger Score Web application, following the [C4 Model](https://c4model.com/) for software architecture documentation.

> **Note**: This document provides detailed diagrams with explanations. For a high-level overview, see [Architecture Documentation](./architecture.md).

## Context Diagram

The Context diagram shows the system as a box in the center, surrounded by its users and the other systems that it interacts with.

```
                    ┌─────────────────────────────┐
                    │      End Users              │
                    │  (Burger Enthusiasts)       │
                    └────────────┬────────────────┘
                                 │
                                 │ Uses
                                 │
                    ┌────────────▼────────────────┐
                    │                             │
                    │    Burger Score Web         │
                    │   (React SPA Frontend)      │
                    │                             │
                    │  - View Restaurants         │
                    │  - Read Reviews             │
                    │  - Submit Reviews           │
                    │  - Upload Images            │
                    └────────────┬────────────────┘
                                 │
                                 │ Integrates with
                                 │
                    ┌────────────▼────────────────┐
                    │                             │
                    │   Burger Backend 1.0™      │
                    │   (Microservices)           │
                    │                             │
                    │  ┌──────────────────────┐  │
                    │  │  Reviews Service     │  │
                    │  └──────────────────────┘  │
                    │  ┌──────────────────────┐  │
                    │  │ Restaurants Service  │  │
                    │  └──────────────────────┘  │
                    │  ┌──────────────────────┐  │
                    │  │  Images Service      │  │
                    │  └──────────────────────┘  │
                    │  ┌──────────────────────┐  │
                    │  │ Location Service     │  │
                    │  └──────────────────────┘  │
                    │  ┌──────────────────────┐  │
                    │  │   Users Service      │  │
                    │  └──────────────────────┘  │
                    │  ┌──────────────────────┐  │
                    │  │ Authentication       │  │
                    │  │ Service              │  │
                    │  │ (Disabled for demo)  │  │
                    │  └──────────────────────┘  │
                    └────────────┬────────────────┘
                                 │
                                 │ Stores images in
                                 │
                    ┌────────────▼────────────────┐
                    │   Cloud Storage             │
                    │  (S3 / Azure Blob Storage)  │
                    └─────────────────────────────┘
```

### Description

**Burger Score Web** is a React-based single-page application that allows burger enthusiasts to:

- Discover nearby burger restaurants
- Read and view burger reviews with scores for taste, texture, and visual presentation
- Submit their own reviews with images

The application integrates with **Burger Backend 1.0™**, a microservices-based backend that provides:

- Restaurant data and location services
- Review management
- [Image storage](./architecture.md#image-upload-architecture) and retrieval
- User management

The backend stores uploaded burger images in **Cloud Storage** (AWS S3 or Azure Blob Storage).

## Container Diagram

The Container diagram zooms into the Burger Score Web system, showing the high-level technical building blocks.

```
┌─────────────────────────────────────────────────────────────────────┐
│                    Burger Score Web Application                      │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │              React Single Page Application                    │   │
│  │                                                               │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │   │
│  │  │    Pages     │  │  Components  │  │   Services   │     │   │
│  │  │              │  │              │  │              │     │   │
│  │  │ • Restaurants│  │ • Header     │  │ • API Client │     │   │
│  │  │ • Reviews    │  │ • Cards      │  │              │     │   │
│  │  │ • Submit     │  │ • Forms      │  │              │     │   │
│  │  │   Review     │  │ • Inputs     │  │              │     │   │
│  │  │ • Restaurant │  │ • Displays  │  │              │     │   │
│  │  │   Details    │  │              │  │              │     │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘     │   │
│  │                                                               │   │
│  │  ┌──────────────┐  ┌──────────────┐                        │   │
│  │  │    Hooks     │  │   Utils      │                        │   │
│  │  │              │  │              │                        │   │
│  │  │ • useGeo-    │  │ • Validation │                        │   │
│  │  │   location   │  │ • ScoreColors│                        │   │
│  │  │              │  │ • OpeningHours│                        │   │
│  │  └──────────────┘  └──────────────┘                        │   │
│  │                                                               │   │
│  │  Technology: React 18, TypeScript, React Router             │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │              Build & Deployment Pipeline                        │   │
│  │                                                               │   │
│  │  • Vite (Build Tool & Dev Server)                            │   │
│  │  • TypeScript Compiler                                        │   │
│  │  • ESLint (Code Quality)                                      │   │
│  │  • Prettier (Code Formatting)                                │   │
│  │  • Vitest (Testing Framework)                                 │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │              Static Asset Output                                │   │
│  │                                                               │   │
│  │  • index.html                                                 │   │
│  │  • JavaScript bundles (code-split)                            │   │
│  │  • CSS files                                                  │   │
│  │  • Optimized images                                           │   │
│  └───────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              │ Deployed to
                              │
                    ┌─────────▼─────────┐
                    │  Cloud Hosting    │
                    │                   │
                    │  AWS: S3 +        │
                    │  CloudFront      │
                    │                   │
                    │  OR               │
                    │                   │
                    │  Azure: Static    │
                    │  Web Apps         │
                    └───────────────────┘
                              │
                              │ API Calls via HTTPS
                              │
                    ┌─────────▼─────────┐
                    │  Burger Backend   │
                    │  1.0™ API         │
                    └───────────────────┘
```

### Container Descriptions

#### React Single Page Application

- **Purpose**: Main user interface container
- **Technology**: React 18, TypeScript, React Router
- **Responsibilities**:
  - Render user interface
  - Handle client-side routing
  - Manage component state
  - Interact with backend APIs
  - Handle user input and validation

#### Pages

- **RestaurantsPage**: Display list of nearby restaurants
- **ReviewsPage**: Display all burger reviews
- **SubmitReviewPage**: Form for submitting new reviews
- **RestaurantDetailsPage**: Display restaurant details, opening hours, and reviews

#### Components

- Reusable UI components with accessibility features
- Semantic HTML structure
- Keyboard navigation support

#### Services

- **API Service**: Centralized HTTP client for backend communication
- Error handling and request/response transformation

#### Hooks

- **useGeolocation**: Browser geolocation API wrapper

#### Utils

- **Validation**: Form validation utilities
- **ScoreColors**: Score-based background color utilities
- **OpeningHours**: Opening hours formatting utilities
- Helper functions

#### Build & Deployment Pipeline

- **Vite**: Fast build tool and development server
- **TypeScript**: Type checking and compilation
- **ESLint**: Code quality and accessibility linting
- **Prettier**: Code formatting
- **Vitest**: Unit and component testing

### Deployment Architecture

The application is built as static files and deployed to:

- **AWS**: S3 bucket with CloudFront CDN
- **Azure**: Static Web Apps with Azure Front Door

The static files are served via CDN for optimal performance globally.
