# FADDL Match SaaS - Production Deployment Guide

A production-ready matchmaking SaaS application built with React, Vite, Supabase, and Stripe integration.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Docker installed and running
- Supabase account with project created
- Stripe account with live API keys
- Resend account for email services

### Environment Setup

1. Copy the environment template:
```bash
cp .env.template .env
```

2. Fill in your production credentials in `.env`:
```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key

# Stripe Configuration
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your-stripe-publishable-key
VITE_STRIPE_PRICE_ID_PREMIUM=your-stripe-price-id

# Email Service
VITE_RESEND_API_KEY=your-resend-api-key
```

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will be available at `http://localhost:4028`

### Production Build

1. Build the application:
```bash
npm run build
```

2. Test the production build:
```bash
npm run serve
```

### Docker Deployment

1. Build the Docker image:
```bash
docker build -t faddl-match-saas .
```

2. Run the container:
```bash
docker run -d --name faddl-match-app -p 80:80 faddl-match-saas
```

3. Or use Docker Compose:
```bash
docker-compose up -d
```

The application includes:
- ✅ Health check endpoint at `/health`
- ✅ Security headers (CSRF, XSS protection)
- ✅ Gzip compression
- ✅ Static asset caching
- ✅ React Router support

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18, Vite, TailwindCSS
- **Backend**: Supabase (Database, Auth, Real-time)
- **Payments**: Stripe
- **Email**: Resend
- **Deployment**: Docker + nginx

### Key Features
1. **User Management**: Profile creation and authentication
2. **Matchmaking**: Profile browsing with filtering
3. **Real-time Chat**: Messaging between matched users
4. **Subscription Management**: Stripe integration with tiers
5. **Guardian Portal**: Parental oversight features
6. **Mobile Responsive**: Optimized for all devices

### Service Architecture
- `profileService`: User profiles and search
- `matchService`: Matching logic and preferences
- `messagingService`: Real-time chat functionality
- `paymentService`: Stripe subscription management
- `guardianService`: Parental controls
- `analyticsService`: User actions and security

## 🔧 CI/CD Pipeline

The repository includes a GitHub Actions workflow that:

1. **Tests**: Runs automated tests
2. **Builds**: Creates optimized production build
3. **Containerizes**: Builds Docker image
4. **Deploys**: Pushes to production server

### Required GitHub Secrets

Set these secrets in your GitHub repository:

```
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
VITE_STRIPE_PUBLISHABLE_KEY
VITE_STRIPE_PRICE_ID_PREMIUM
VITE_RESEND_API_KEY
DOCKER_USERNAME
DOCKER_PASSWORD
PRODUCTION_HOST
PRODUCTION_USER
PRODUCTION_SSH_KEY
```

## 🔒 Security

- Environment variables are properly configured
- Security headers implemented
- Stripe integration uses publishable keys only
- CORS and XSS protection enabled
- Input validation and sanitization
- Rate limiting on API endpoints

## 📊 Monitoring

- Health check endpoint: `/health`
- Application metrics via Supabase
- Error tracking and logging
- Performance monitoring
- User analytics

## 🛠️ Development

### Project Structure
```
src/
├── components/ui/        # Reusable UI components
├── pages/               # Page components
├── services/            # API integration
├── contexts/            # React contexts
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── styles/             # CSS and Tailwind styles
```

### Available Scripts
- `npm start` - Development server
- `npm run build` - Production build
- `npm run serve` - Preview production build
- `npm test` - Run tests

## 📝 License

Private and confidential. All rights reserved.

## 🤝 Support

For deployment support or issues, contact the development team.

---

Generated with [Claude Code](https://claude.ai/code) 🤖
