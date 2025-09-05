# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Development Server
- `npm start` - Start Vite development server on port 4028
- `npm run build` - Build application for production (outputs to `build/` directory)
- `npm run serve` - Preview production build locally

### Key Scripts
- Uses Vite as build tool with React
- Development server runs on port 4028 with host `0.0.0.0`
- Production builds include sourcemaps and have chunk size warning limit of 2MB

## Architecture Overview

### Tech Stack
- **Frontend**: React 18 with Vite build tool
- **Routing**: React Router v6 with declarative route configuration
- **Styling**: TailwindCSS with extensive plugins (forms, typography, aspect-ratio, container-queries, animations)
- **State Management**: Redux Toolkit available but context-based auth is primary
- **Backend Integration**: Supabase for database and authentication
- **Payments**: Stripe integration for subscription management
- **Data Visualization**: D3.js and Recharts
- **Forms**: React Hook Form
- **Animations**: Framer Motion

### Project Structure
- **Entry Point**: `src/index.jsx` → `src/App.jsx` → `src/Routes.jsx`
- **Pages**: Domain-organized page components in `src/pages/`
  - Landing, user dashboard, profile browsing, chat interface, membership management
  - Guardian portal for parental oversight features
  - Onboarding wizard for new user setup
- **Components**: Reusable UI components in `src/components/ui/`
- **Services**: API integration layers in `src/services/`
- **Authentication**: Context-based auth with `src/contexts/AuthContext.jsx`

### Core Application Features
This is a matchmaking/dating application with the following key domains:

1. **User Management**: Profile creation, authentication, onboarding wizard
2. **Matchmaking**: Profile browsing, filtering, compatibility scoring
3. **Communication**: Chat interface with message management
4. **Membership System**: Stripe-integrated subscription tiers with usage limits
5. **Guardian Oversight**: Parental controls and monitoring features
6. **Payment Processing**: Subscription management with Stripe

### Database Integration
- **Primary Database**: Supabase with comprehensive service layer
- **Services**: Modular service architecture in `src/services/supabaseService.js`
  - `profileService`: Profile management and search
  - `matchService`: Match creation and management
  - `messagingService`: Chat and conversation handling
  - `paymentService`: Subscription and payment tracking
  - `guardianService`: Parental oversight features
  - `analyticsService`: User actions and security events
- **Authentication**: Context-based with profile synchronization

### Key Architectural Patterns
- **Service Layer Architecture**: Clean separation between UI and data access
- **Context-Based State**: Authentication state managed via React Context
- **Route-Based Code Splitting**: Page-level components for better loading
- **Error Boundaries**: Application-level error handling with `ErrorBoundary`
- **Environment Configuration**: Vite environment variables for external services

### External Service Integration
- **Supabase**: Database, authentication, real-time subscriptions
  - Requires: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- **Stripe**: Payment processing and subscription management
  - Requires: `VITE_STRIPE_PUBLISHABLE_KEY`
- **Environment Setup**: Copy `.env` file and configure required API keys

### Development Notes
- **Authentication Flow**: AuthContext manages user state and profile synchronization
- **Protected Routes**: Check user authentication status before rendering protected pages
- **Guardian Features**: Special parental oversight functionality with separate portal
- **Membership Tiers**: Free vs premium features with usage limits and upgrade flows
- **Real-time Features**: Chat interface with Supabase real-time subscriptions