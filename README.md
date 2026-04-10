# DealDome - Classified Ads Platform

A modern, full-featured classified ads platform built with Next.js 15, designed for buying and selling goods, services, and properties.

## 🚀 Features

- **User Authentication**: Email/password and social login (Google)
- **Ad Management**: Post, edit, and manage classified ads
- **Categories**: Real Estate, Vehicles, Electronics, Fashion & Beauty, and more
- **Search & Filters**: Advanced search with location-based filtering
- **Chat System**: Real-time messaging between buyers and sellers
- **Payment Integration**: Stripe-powered subscriptions and payments
- **Location Services**: Mapbox integration for location-based features
- **Favorites & History**: Save favorite ads and track search history
- **Responsive Design**: Mobile-first design with modern UI
- **Real-time Notifications**: Firebase-powered push notifications

## 🏗️ Project Structure

### 📁 App Router Structure (`app/`)

```
app/
├── (auth)/                     # Authentication Route Group
│   ├── _components/           # Auth-specific components
│   │   ├── apple.tsx         # Apple OAuth component
│   │   ├── google.tsx        # Google OAuth component
│   │   ├── login-form.tsx    # Login form component
│   │   ├── otp-dialog.tsx    # OTP verification dialog
│   │   ├── signup-form.tsx   # Registration form
│   │   └── twitter.tsx       # Twitter OAuth component
│   ├── layout.tsx            # Auth layout wrapper
│   ├── login/page.tsx        # Login page
│   ├── reset-password/       # Password reset flow
│   └── signup/page.tsx       # Registration page
│
├── (homePage)/               # Homepage Route Group
│   ├── components/           # Homepage-specific components
│   │   ├── banner-carousel.tsx    # Banner carousel
│   │   ├── category-nav.tsx       # Category navigation
│   │   ├── download-app-banner.tsx # App download banner
│   │   ├── featured-ad-banner.tsx  # Featured ads banner
│   │   ├── search-bar.tsx          # Search functionality
│   │   └── top-categories.tsx      # Top categories display
│   └── page.tsx              # Main homepage
│
├── api/                      # Next.js API Routes (Backend Proxy)
│   ├── ad/index.ts          # Ad management endpoints
│   ├── address/index.ts     # Address management
│   ├── auth/index.ts        # Authentication endpoints
│   ├── banner/index.ts      # Banner management
│   ├── category/index.ts    # Category operations
│   ├── chat-support/index.ts # Support chat
│   ├── favourite/index.ts   # Favorites management
│   ├── healthy/route.ts     # Health check endpoint
│   ├── home/index.ts        # Homepage data
│   ├── location/index.ts    # Location services
│   ├── notification/index.ts # Push notifications
│   ├── payments/index.ts    # Payment processing
│   ├── plan/index.ts        # Subscription plans
│   ├── ratings/index.ts     # User ratings
│   ├── search-history/index.ts # Search history
│   ├── subscription/index.ts # User subscriptions
│   ├── user/index.ts        # User profile management
│   └── user-settings/index.ts # User preferences
│
├── categories/[...categories]/ # Dynamic Category Pages
│   ├── components/          # Category page components
│   │   ├── gallery-dialog.tsx     # Image gallery
│   │   ├── grid-view.tsx          # Grid layout for ads
│   │   ├── list-view.tsx          # List layout for ads
│   │   ├── product-details.tsx    # Individual ad details
│   │   ├── product-gallery.tsx    # Product image gallery
│   │   ├── product-header.tsx     # Product page header
│   │   └── rating-dialog.tsx      # Rating/review system
│   └── page.tsx             # Dynamic category page
│
├── chat/                    # Real-time Chat System
│   ├── _components/         # Chat components
│   │   ├── chat-module.tsx      # Main chat module
│   │   ├── chat-sidebar.tsx     # Chat sidebar
│   │   ├── chat-window.tsx      # Chat conversation window
│   │   ├── ChatList.tsx         # Chat list component
│   │   ├── MessageBubble.tsx    # Individual message bubble
│   │   └── types.ts             # Chat TypeScript types
│   ├── layout.tsx           # Chat layout wrapper
│   └── page.tsx             # Chat page
│
├── favorites/               # User Favorites Management
│   ├── components/
│   │   ├── empty-state.tsx      # Empty favorites state
│   │   ├── favourite-card.tsx   # Favorite ad card
│   │   └── loading-skeleton.tsx # Loading placeholder
│   └── page.tsx             # Favorites page
│
├── post-ad/                 # Ad Posting Flow (Multi-step)
│   ├── [...categories]/     # Dynamic ad posting by category
│   │   ├── components/      # Ad posting components
│   │   │   ├── dynamic-form.tsx     # Dynamic form based on category
│   │   │   ├── rera-form.tsx        # Real estate specific form
│   │   │   ├── static-form.tsx      # Static form fields
│   │   │   └── render-fields.tsx    # Form field renderer
│   │   └── page.tsx         # Dynamic ad posting page
│   ├── ad-location/         # Location selection step
│   │   ├── components/map-location-input.tsx
│   │   └── page.tsx
│   ├── post-ad-success/     # Success confirmation
│   ├── select-category/     # Category selection step
│   └── layout.tsx           # Ad posting layout
│
├── edit-ad/                 # Ad Editing Flow (Simplified)
│   ├── [id]/               # Edit specific ad by ID
│   │   └── page.tsx         # Main ad editing page
│   ├── components/          # Edit-specific components
│   │   ├── edit-dynamic-form.tsx    # Dynamic form for category fields
│   │   └── edit-static-form.tsx     # Static form for basic details
│   ├── layout.tsx           # Edit ad layout with contexts
│   └── page.tsx             # Redirects to my-ads if no ID
│
├── settings/                # User Settings & Profile Management
│   ├── address/             # Address management
│   │   ├── components/address-card.tsx
│   │   └── new/page.tsx     # Add new address
│   ├── components/          # Shared settings components
│   │   ├── notification-items.tsx
│   │   └── side-bar.tsx     # Settings sidebar
│   ├── layout.tsx           # Settings layout
│   ├── my-ads/              # User's posted ads
│   │   └── components/ad-card.tsx
│   ├── notifications/       # Notification preferences
│   ├── profile/             # Profile management
│   │   └── components/verify-otp.tsx
│   └── user-settings/       # Account settings
│       └── components/      # Settings UI components
│           ├── header.tsx
│           ├── section.tsx
│           └── toggle.tsx
│
└── [Static Pages]          # Static Content Pages
    ├── about/page.tsx
    ├── help/page.tsx
    ├── privacy-policy/page.tsx
    ├── support/page.tsx
    └── terms/page.tsx
```

### 🧩 Component Architecture (`components/`)

```
components/
├── ui/                      # Shadcn/ui Component Library (40+ components)
│   ├── accordion.tsx        # Collapsible content sections
│   ├── alert-dialog.tsx     # Confirmation and warning dialogs
│   ├── avatar.tsx           # User profile avatars
│   ├── badge.tsx            # Status and category badges
│   ├── button.tsx           # Multiple button variants and sizes
│   ├── card.tsx             # Content containers and cards
│   ├── carousel.tsx         # Image and product carousels
│   ├── dialog.tsx           # Modal dialogs and popups
│   ├── dropdown-menu.tsx    # Context and dropdown menus
│   ├── form.tsx             # Form components and validation
│   ├── input.tsx            # Text inputs and form fields
│   ├── navigation-menu.tsx  # Main navigation components
│   ├── select.tsx           # Dropdown selection components
│   ├── skeleton.tsx         # Loading state placeholders
│   ├── tabs.tsx             # Tabbed interface components
│   ├── toast.tsx            # Notification toast messages
│   └── tooltip.tsx          # Hover information tooltips
│
├── common/                  # Shared Business Logic Components
│   ├── categories-carousel.tsx  # Category browsing carousel
│   ├── deal-product-card.tsx    # Special deal/offer product cards
│   ├── dynamic-image.tsx        # Optimized image component with lazy loading
│   ├── filter.tsx              # Advanced search and filter components
│   ├── horizontal-card.tsx     # Horizontal layout product cards
│   ├── list-card.tsx           # List view product display cards
│   ├── product-card.tsx        # Standard product display cards
│   ├── result-pagination.tsx   # Search result pagination
│   └── verification-tooltip.tsx # User verification status indicators
│
├── skeletons/               # Loading State Components
│   ├── list-loading.tsx      # List view loading skeleton
│   ├── message-loading.tsx   # Chat message loading skeleton
│   ├── pricing-plans.tsx     # Pricing plans loading skeleton
│   ├── product.tsx           # Product card loading skeleton
│   └── settings/             # Settings page loading skeletons
│       └── profile-skeleton.tsx
│
└── [Core Application Components] # App-specific components
    ├── footer.tsx           # Site footer with links and info
    ├── nav-bar.tsx          # Main navigation bar with search
    ├── profile-dropdown.tsx # User profile dropdown menu
    ├── search-header.tsx    # Global search header component
    ├── typing-indicator.tsx # Chat typing indicator
    ├── image-input.tsx      # Image upload and preview component
    ├── map-input.tsx        # Map location input component
    ├── no-ads.tsx           # Empty state for no advertisements
    └── magicui/             # Special effects and animations
        └── confetti.tsx     # Celebration and success effects
```

### 🔧 Core Architecture Layers

#### State Management (`contexts/`, `store/`, `hooks/`)

```
├── contexts/                # React Context Providers (Global State)
│   ├── ad-flow-context.tsx      # Ad posting flow state management
│   ├── chat-provider.tsx        # Real-time chat system provider
│   ├── profile-wrapper.tsx      # User profile context provider
│   ├── query-client.tsx         # React Query client configuration
│   ├── stripe-wrapper.tsx       # Stripe payment provider setup
│   ├── post-ad.tsx             # Ad posting context and state
│   └── edit-ad.tsx             # Ad editing context and state management
│
├── store/                   # Zustand State Management (Client State)
│   ├── filter.ts               # Search and filter state
│   ├── pagination.ts           # Pagination state across the app
│   ├── use-chat-store.ts       # Chat conversations and messages
│   └── user-session.ts         # User authentication session
│
└── hooks/                   # Custom React Hooks (Reusable Logic)
    ├── use-admin-chat.ts        # Admin chat functionality
    ├── use-can-post-ads.ts      # Ad posting permissions check
    ├── use-chat.ts              # Chat operations and state
    ├── use-debounce.ts          # Input debouncing utility
    ├── use-fcm-token.ts         # Firebase messaging token management
    ├── use-list-action.ts       # List manipulation operations
    ├── use-mobile.tsx           # Mobile device detection
    ├── use-password-strength.ts # Password strength validation
    └── use-toast.ts             # Toast notification management
```

#### Type Safety (`interfaces/`, `types/`, `schema/`)

```
├── interfaces/              # API Response Type Definitions
│   ├── ad/index.ts             # Advertisement data structures
│   ├── auth/index.ts           # Authentication response types
│   ├── banner/index.ts         # Banner and promotional content types
│   ├── category/index.ts       # Product category definitions
│   ├── chat-support/index.ts   # Support chat message types
│   ├── favourite/index.ts      # User favorites data types
│   ├── home/index.ts           # Homepage data structures
│   ├── location/index.ts       # Geographic location types
│   ├── payments/index.ts       # Payment processing types
│   ├── plan/index.ts           # Subscription plan types
│   ├── ratings/index.ts        # User rating and review types
│   ├── user/index.ts           # User profile and account types
│   └── user-settings/index.ts  # User preference settings types
│
├── types/                   # Additional Type Definitions
│   ├── ad.ts                   # Extended ad-related types
│   ├── banner.ts               # Banner component types
│   ├── brands.ts               # Product brand definitions
│   ├── categories.ts           # Category hierarchy types
│   ├── chat.ts                 # Chat system types
│   ├── home.ts                 # Homepage component types
│   ├── next-auth.d.ts          # NextAuth.js type extensions
│   ├── profile.ts              # User profile component types
│   ├── search-history.ts       # Search history data types
│   ├── user-address.ts         # User address information types
│   └── user-setting.ts         # User settings component types
│
└── schema/                  # Form Validation Schemas (Zod)
    ├── post-ad-schema.ts       # Ad posting form validation
    ├── rera-schema.tsx         # Real estate specific validation
    ├── signup-schema.tsx       # User registration validation
    └── static-schema.ts        # Static form field validation
```

#### Data Layer (`react-queries/`, `services/`, `helpers/`)

```
├── react-queries/           # React Query API Integration
│   ├── ad/index.ts             # Ad CRUD operations
│   ├── auth/index.ts           # Authentication API calls
│   ├── banner/index.ts         # Banner management queries
│   ├── categories/index.ts     # Category data queries
│   ├── favourite/index.ts      # Favorites management
│   ├── home/index.ts           # Homepage data fetching
│   ├── location/index.ts       # Location-based queries
│   ├── notifications/index.ts  # Push notification queries
│   ├── payments/index.ts       # Payment processing queries
│   ├── plan/index.ts           # Subscription plan queries
│   ├── rating/index.ts         # Rating and review queries
│   ├── subscription/index.ts   # User subscription queries
│   ├── support/index.ts        # Support ticket queries
│   └── user/index.ts           # User profile queries
│
├── services/                # External Service Integrations
│   ├── api-client.ts           # Axios HTTP client configuration
│   └── local-storage.ts        # Browser local storage utilities
│
└── helpers/                 # Utility Functions and Helpers
    ├── blue-image.ts           # Image processing and optimization
    ├── fetch-google-phoneNo.ts # Google phone number integration
    ├── send-notification.ts    # Push notification helpers
    ├── show-toasts.ts          # Toast notification display
    ├── start-chat.ts           # Chat initialization utilities
    ├── swr.ts                  # SWR configuration helpers
    └── upload-image-firebase.ts # Firebase image upload utilities
```

#### Configuration (`constants/`, `firebase/`, `actions/`)

```
├── constants/               # Application Constants and Data
│   ├── categories.tsx          # Product category definitions
│   ├── chats.ts                # Chat system constants
│   ├── cities-data.json        # Geographic location data
│   ├── common-fields.ts        # Common form field definitions
│   ├── country-codes.ts        # International country codes
│   ├── data.ts                 # Static application data
│   ├── excluded-fields.ts      # Form field exclusion rules
│   ├── filters.ts              # Search filter definitions
│   ├── footer.ts               # Footer content configuration
│   └── icons.ts                # Icon and symbol definitions
│
├── firebase/                # Firebase Service Configuration
│   ├── firebase.ts            # Firebase app initialization
│   ├── messaging.ts           # Firebase Cloud Messaging setup
│   └── notifications.ts       # Push notification configuration
│
├── actions/                 # Next.js Server Actions
│   └── cookies.action.ts       # Server-side cookie management
│
└── lib/                     # Core Library Functions
    ├── getImage.ts             # Image handling utilities
    └── utils.ts                # General utility functions
```

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + Shadcn/ui
- **State Management**: React Query + Zustand
- **Forms**: React Hook Form + Zod validation

### Backend Services

- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **File Storage**: Firebase Storage
- **Real-time**: Firebase Realtime Database
- **Payments**: Stripe
- **Maps**: Mapbox GL JS
- **Notifications**: Firebase Cloud Messaging

### DevOps & Deployment

- **CI/CD**: GitHub Actions
- **Deployment**: AWS EC2 with PM2
- **Package Manager**: Yarn
- **Linting**: ESLint
- **Build Tool**: Next.js (Turbopack)

## 🔄 Application Architecture & Data Flow

### 🏛️ Architectural Patterns

#### 1. **Route Group Organization**

- `(auth)` - Authentication-related pages with shared layout
- `(homePage)` - Homepage components with specific styling
- Uses Next.js 15 App Router for file-based routing

#### 2. **Component Composition Pattern**

```
Page Component (Data Fetching)
├── Layout Component (Structure)
├── Feature Components (Business Logic)
├── UI Components (Presentation)
├── Shared Components (Reusable)
└── Loading Components (UX)
```

#### 3. **State Management Hierarchy**

```
Global State (Context + Zustand)
├── Server State (React Query)
├── Client State (Zustand)
├── Component State (useState/useReducer)
└── Form State (React Hook Form)
```

#### 4. **API Integration Pattern**

```
Frontend (Next.js API Routes)
├── Client-side API calls
├── Server-side data fetching
├── Authentication middleware
└── Proxy to external backend
```

### 🔄 User Journey Flows

#### **Authentication Flow**

```mermaid
graph TD
    A[User Visits Site] --> B{Authenticated?}
    B -->|No| C[Show Login/Signup]
    B -->|Yes| D[Load User Session]
    C --> E[Social Auth / Email Auth]
    E --> F[OTP Verification]
    F --> G[Create Session]
    G --> H[Redirect to Dashboard]
```

#### **Ad Posting Flow**

```mermaid
graph TD
    A[User Clicks 'Post Ad'] --> B[Select Category]
    B --> C[Dynamic Form Generation]
    C --> D[Fill Ad Details]
    D --> E[Upload Images]
    E --> F[Select Location]
    F --> G[Review & Submit]
    G --> H[Payment Processing]
    H --> I[Ad Published]
```

#### **Ad Editing Flow**

```mermaid
graph TD
    A[User Clicks 'Edit Ad'] --> B[Navigate to /edit-ad/ID]
    B --> C[Fetch Existing Ad Data]
    C --> D[Setup EditAdContext]
    D --> E{Category Has Fields?}
    E -->|Yes| F[Show Dynamic Form]
    E -->|No| G[Show Static Form Only]
    F --> H[Pre-populate Dynamic Fields]
    H --> I[User Submits Dynamic Data]
    I --> J[Show Static Form]
    G --> J
    J --> K[Pre-populate All Fields]
    K --> L[User Makes Changes]
    L --> M[Submit Updated Data]
    M --> N[API Update Request]
    N --> O[Success Redirect to My Ads]
```

#### **Search & Discovery Flow**

```mermaid
graph TD
    A[Homepage Load] --> B[Fetch Categories & Banners]
    B --> C[Display Featured Ads]
    C --> D[User Searches/Filter]
    D --> E[API Query with Filters]
    E --> F[Display Results]
    F --> G[Pagination/Load More]
    G --> H[Save Search History]
```

#### **Real-time Chat Flow**

```mermaid
graph TD
    A[User Opens Chat] --> B[Load Chat History]
    B --> C[Establish WebSocket]
    C --> D[Real-time Message Sync]
    D --> E[Push Notifications]
    E --> F[Message Encryption]
    F --> G[Offline Message Queue]
```

### 📊 Data Layer Architecture

#### **API Response Caching Strategy**

```
React Query Cache
├── Homepage Data (5min)
├── User Profile (10min)
├── Categories (30min)
├── Search Results (2min)
└── Chat Messages (Real-time)
```

#### **State Synchronization**

```
Server State (React Query) ↔ Client State (Zustand) ↔ Local Storage
├── Authentication tokens
├── User preferences
├── Search filters
├── Chat drafts
└── Form data
```

### 🔒 Security Architecture

#### **Authentication & Authorization**

- JWT tokens with refresh mechanism
- Role-based access control (RBAC)
- API rate limiting and throttling
- CSRF protection with tokens

#### **Data Protection**

- Firebase security rules
- Input sanitization with Zod schemas
- XSS prevention with content security policies
- Secure cookie configuration

### 📱 Responsive Design Strategy

#### **Mobile-First Approach**

```
Breakpoint Strategy:
├── Mobile (320px - 768px)
├── Tablet (768px - 1024px)
└── Desktop (1024px+)

Component Patterns:
├── Collapsible navigation
├── Touch-optimized buttons
├── Swipe gestures for carousels
├── Progressive image loading
└── Offline-capable features
```

## 🎯 Edit-Ad Feature Implementation

### Architecture Overview

The Edit-Ad feature provides a streamlined workflow for users to modify their existing advertisements. It follows a simplified approach compared to the multi-step post-ad flow, focusing on direct editing with pre-populated data.

### Key Components

#### **EditAdContext (`contexts/edit-ad.tsx`)**

- Custom context provider for ad editing state management
- Handles category data, form states, and ad data population
- Provides `setCurrentCategory` functionality for dynamic category setting
- Manages path segments for compatibility with existing components

#### **EditAdProvider Features**

```typescript
interface EditAdContextValue {
  adData: any; // Dynamic form field data
  setAdData: Function; // Update dynamic fields
  staticData: StaticInputType; // Static form data
  setStaticData: Function; // Update static fields
  currentCategory: Category; // Ad category from existing data
  setCurrentCategory: Function; // Set category dynamically
  showStaticForm: boolean; // Control form flow
  setShowStaticForm: Function; // Toggle static form display
}
```

#### **EditDynamicForm (`edit-ad/components/edit-dynamic-form.tsx`)**

- Reuses existing `RenderField` component for consistent UI
- Implements Zod validation with `createFieldSchema`
- Pre-populates fields with existing `ad.extraFields` data
- Follows exact same workflow as post-ad `DynamicForm`

#### **EditStaticForm (`edit-ad/components/edit-static-form.tsx`)**

- Handles all static ad fields (title, description, price, etc.)
- Integrates with `ImageInput`, `MapboxPolygonInput`, and location APIs
- Builds proper `PostAdPayload` structure for API submission
- Uses `editAd()` API call for updating existing advertisements

### Workflow Implementation

#### **URL Structure**

```
/edit-ad/{adId}  →  Direct ad editing by ID
```

#### **Data Flow**

1. **Initial Load**: Fetch ad data by ID from API
2. **Context Setup**: Populate `EditAdContext` with existing data
3. **Category Detection**: Set `currentCategory` from ad data
4. **Form Rendering**:
   - If category has fields → Show `EditDynamicForm` first
   - If no fields → Show `EditStaticForm` directly
5. **Data Pre-population**: All forms auto-filled with existing values
6. **Submission**: Update ad via `editAd(id, payload)` API call

#### **Key Technical Decisions**

- **No Category Selection**: Skip category exploration since ad already has category
- **Direct Form Access**: Immediate form display with pre-populated data
- **Single Data Fetch**: Avoid duplicate API calls and infinite loops
- **Context Isolation**: Separate `EditAdContext` prevents conflicts with `PostAdContext`
- **Component Reuse**: Leverage existing `RenderField`, location, and validation logic

#### **Error Handling & Optimizations**

- **Ownership Validation**: Verify user owns the ad before allowing edits
- **Optimized useEffect**: Conditional execution to prevent infinite re-renders
- **Proper Type Safety**: Full TypeScript integration with `PostAdPayload` interface
- **Field Mapping**: Correct mapping of `contactPhoneNumber` → `phoneNo`, etc.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Yarn package manager
- Firebase project
- Stripe account
- Mapbox account

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dealdome
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Environment Setup**

   Create a `.env.local` file with the following variables:

   ```env
   # Backend API
   NEXT_PUBLIC_BACKEND_URL=your_backend_api_url

   # Firebase Configuration
   NEXT_PUBLIC_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_AUTH_DOMAIN=your_firebase_auth_domain
   NEXT_PUBLIC_PROJECT_ID=your_firebase_project_id
   NEXT_PUBLIC_STORAGE_BUCKET=your_firebase_storage_bucket
   NEXT_PUBLIC_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   NEXT_PUBLIC_APP_ID=your_firebase_app_id
   NEXT_PUBLIC_MEASUREMENT_ID=your_firebase_measurement_id
   NEXT_PUBLIC_FIREBASE_VAPID_KEY=your_firebase_vapid_key

   # Google OAuth
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret

   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key

   # Mapbox
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token

   # Build Configuration
   NODE_ENV=development
   NEXT_TELEMETRY_DISABLED=1
   ```

4. **Firebase Setup**
   - Create a Firebase project
   - Enable Authentication, Firestore, and Storage
   - Configure Firebase Admin SDK
   - Set up Firebase Cloud Messaging for notifications

5. **Stripe Setup**
   - Create a Stripe account
   - Configure webhook endpoints for subscription events
   - Set up payment methods and pricing plans

6. **Mapbox Setup**
   - Create a Mapbox account
   - Generate an access token
   - Configure geocoding and map services

### Development

```bash
# Start development server
yarn dev

# Build for production
yarn build

# Start production server
yarn start

# Run linting
yarn lint
```

## 📁 Architecture Overview

### Application Flow

1. **Authentication Flow**
   - User registers/logs in via email or Google OAuth
   - JWT tokens stored in cookies for session management
   - Protected routes check authentication status

2. **Ad Management Flow**
   - **Posting**: User selects category and fills out ad details
   - **Editing**: Direct access via `/edit-ad/{id}` with pre-populated forms
   - Images uploaded to Firebase Storage
   - Location data captured via Mapbox integration
   - Ads submitted/updated via backend API with proper validation

3. **Search & Discovery**
   - Homepage displays featured ads and categories
   - Advanced search with filters and location
   - Real-time search suggestions
   - Saved searches and favorites

4. **Communication Flow**
   - Real-time chat between buyers and sellers
   - Firebase Realtime Database for message persistence
   - Push notifications for new messages
   - Chat history and file sharing

### State Management

- **Server State**: React Query for API data caching
- **Client State**: Zustand for user session and UI state
- **Form State**: React Hook Form for complex forms
- **Global State**: Context providers for shared state

## 🔧 API Integration

The application uses a hybrid architecture:

- **Frontend**: Next.js API routes for client-side requests
- **Backend**: External REST API for business logic
- **Database**: Firebase Firestore for real-time data
- **File Storage**: Firebase Storage for images and documents

### Key API Endpoints

- `/api/auth/*` - Authentication operations
- `/api/ad/*` - Ad management
- `/api/user/*` - User profile and settings
- `/api/chat/*` - Real-time messaging
- `/api/payment/*` - Payment processing

## 🚀 Deployment

### Production Deployment

The application uses GitHub Actions for automated deployment:

1. **Build Process**
   - Install dependencies with Yarn
   - Build Next.js application
   - Create optimized production bundle

2. **Deployment Process**
   - Deploy to AWS EC2 instance
   - Use PM2 for process management
   - Automatic SSL certificate renewal
   - Database migrations and backups

### Environment Variables

Production environment variables are managed through:

- GitHub Secrets for sensitive data
- GitHub Variables for non-sensitive configuration
- AWS Systems Manager Parameter Store for runtime configuration

## 🧪 Development Guidelines

### Code Organization

- **Components**: Atomic design principles
- **Hooks**: Custom hooks for reusable logic
- **Services**: External API integrations
- **Types**: TypeScript interfaces and types
- **Constants**: Application-wide constants

### Best Practices

- TypeScript for type safety
- ESLint for code quality
- Component composition over inheritance
- Responsive design with mobile-first approach
- Accessibility (WCAG 2.1) compliance
- Performance optimization with code splitting

## 📊 Performance Features

- **Image Optimization**: Next.js Image component with WebP support
- **Code Splitting**: Route-based and component-based splitting
- **Caching**: React Query for API response caching
- **Lazy Loading**: Components and images loaded on demand
- **Bundle Analysis**: Webpack bundle analyzer for optimization

## 🔒 Security

- **Authentication**: JWT-based authentication with refresh tokens
- **Authorization**: Role-based access control
- **Data Validation**: Zod schemas for input validation
- **CSRF Protection**: CSRF tokens for state-changing operations
- **XSS Prevention**: Content Security Policy headers
- **Secure Headers**: Security headers middleware

## 📱 Mobile Responsiveness

- **Mobile-First Design**: Tailwind CSS responsive utilities
- **Touch Interactions**: Optimized for mobile touch interfaces
- **Progressive Web App**: PWA capabilities for mobile app experience
- **Offline Support**: Service worker for offline functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**DealDome** - Connecting buyers and sellers in your community.
