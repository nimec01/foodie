# Foodie - Recipe Management Application

Foodie is a full-stack recipe management application built with modern web technologies. It provides a comprehensive platform for managing dishes, variants, recipes, and serving schedules through an intuitive web interface.

## Architecture Overview

### Technology Stack
- **Frontend**: Nuxt.js 4.1.2 (Vue 3), TailwindCSS, DaisyUI
- **Backend**: Hono.js 4.9.7 with Node.js
- **Database**: SQLite with Drizzle ORM
- **Build System**: Turbo (monorepo), pnpm workspaces
- **Linting**: ESLint with @antfu/eslint-config
- **TypeScript**: Full type safety across the stack

### Applications Structure
```
apps/
├── hono-api/          # Backend API server (Hono.js + TypeScript)
│   ├── src/
│   │   ├── routes/    # API endpoint definitions
│   │   ├── database/  # Database schema and migrations
│   │   ├── lib/       # Shared utilities and types
│   │   └── index.ts   # Application entry point
│   └── drizzle/       # Database migrations
├── nuxt-frontend/     # Frontend web application (Nuxt.js + Vue 3)
│   ├── app/
│   │   ├── pages/     # Application pages
│   │   ├── components/ # Vue components
│   │   ├── composables/ # Vue composables
│   │   └── lib/       # Frontend utilities
│   └── public/        # Static assets
```

### Core Features
- **Dish Management**: Create and manage different types of dishes (lunch, dinner, etc.)
- **Dish Variants**: Multiple versions/preparations of the same dish
- **Recipe Management**: Detailed cooking instructions for dish variants
- **Serving Schedule**: Track when dishes were served and plan future meals
- **Calendar View**: Visual representation of meal planning
- **RESTful API**: Well-documented API with OpenAPI specifications

## Repository Structure

```
.
├── .changeset/                # Changeset configuration for releases
├── .github/                   # GitHub Actions workflows and configs
├── apps/                      # Application directories
│   ├── hono-api/             # Backend API application
│   └── nuxt-frontend/        # Frontend web application
├── dockerfiles/              # Docker build configurations
├── docker-compose.yml        # Production deployment setup
├── package.json              # Root package.json with workspace scripts
├── pnpm-workspace.yaml       # pnpm workspace configuration
├── turbo.json               # Turborepo build pipeline config
└── README.md                # This file
```

## Quick Start

For developers who want to get up and running immediately:

```bash
# Clone and setup
git clone https://github.com/nimec01/foodie.git
cd foodie
npm install -g pnpm
pnpm install --frozen-lockfile

# Database setup
cd apps/hono-api
cp .env.example .env
npx drizzle-kit migrate
cd ../..

# Build everything
pnpm build

# Start API server (Terminal 1)
cd apps/hono-api && pnpm dev

# Start frontend (Terminal 2)
cd apps/nuxt-frontend && NUXT_PUBLIC_API_URL=http://localhost:9999 pnpm dev
```

Then open:
- Frontend: http://localhost:3000
- API Docs: http://localhost:9999/reference

## Prerequisites

- **Node.js**: v20+ (LTS recommended)
- **pnpm**: Package manager (install with `npm install -g pnpm`)
- **Git**: For version control

> **Note**: This project uses pnpm workspaces and Turborepo for efficient monorepo management. Using npm or yarn instead of pnpm may cause dependency resolution issues.

## Setup and Installation

### 1. Clone the Repository
```bash
git clone https://github.com/nimec01/foodie.git
cd foodie
```

### 2. Install Dependencies
```bash
# Install all dependencies for the monorepo (takes ~1-2 minutes)
pnpm install --frozen-lockfile
```

> **Important**: The initial installation downloads many packages and may take 1-2 minutes. Do not interrupt this process.

### 3. Database Setup
```bash
# Navigate to API directory
cd apps/hono-api

# Copy environment configuration
cp .env.example .env

# Run database migrations (creates SQLite database)
npx drizzle-kit migrate
```

This creates a `database.sqlite` file in the `apps/hono-api/` directory with the following schema:
- **Dishes**: Main dish entities (name, description, type)
- **Dish Variants**: Different preparations of dishes
- **Serve Events**: Historical record of when dishes were served
- **Recipes**: Detailed cooking instructions for variants

### 4. Build Applications
```bash
# Return to root directory
cd ../..

# Build all applications (takes ~1 minute)
pnpm build
```

> **Note**: You may see warnings about Google Fonts, Sentry, or Sharp during the build. These are expected in development and don't affect functionality.

## Development

### Starting the Development Servers

#### Backend API Server
```bash
cd apps/hono-api
pnpm dev
```
- Runs on: http://localhost:9999
- API documentation: http://localhost:9999/reference
- Health check: http://localhost:9999 (returns `{"message":"This is Foodie API 🍟"}`)

#### Frontend Development Server
```bash
# In a new terminal
cd apps/nuxt-frontend
NUXT_PUBLIC_API_URL=http://localhost:9999 pnpm dev
```
- Runs on: http://localhost:3000
- **Requires the API server to be running first**
- Main pages available:
  - Homepage: http://localhost:3000
  - Dishes: http://localhost:3000/dishes
  - Calendar: http://localhost:3000/calendar

### Development Commands

#### Root Level Commands (run from repository root)
```bash
# Build all applications
pnpm build

# Run type checking across all apps
pnpm check-types

# Run linting across all apps
pnpm lint

# Build Docker images
pnpm docker:build:hono-api
pnpm docker:build:nuxt-frontend
```

#### API-specific Commands (run from `apps/hono-api/`)
```bash
# Start development server with hot reload
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint

# Fix linting issues
pnpm lint:fix

# Type checking only
pnpm check-types
```

#### Frontend-specific Commands (run from `apps/nuxt-frontend/`)
```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Generate static site
pnpm generate

# Run linting
pnpm lint

# Fix linting issues
pnpm lint:fix

# Type checking only
pnpm check-types
```

### Database Management

```bash
cd apps/hono-api

# Generate new migration after schema changes
npx drizzle-kit generate

# Apply migrations to database
npx drizzle-kit migrate

# Open database studio (visual interface)
npx drizzle-kit studio
```

### Environment Configuration

#### API Environment Variables (`.env` in `apps/hono-api/`)
```env
NODE_ENV=development
PORT=9999
LOG_LEVEL=debug
DATA_DIRECTORY=./data
DATABASE_URL=file:database.sqlite
```

#### Frontend Environment Variables
```bash
# Set when starting development server
NUXT_PUBLIC_API_URL=http://localhost:9999
```

## API Documentation

The API provides comprehensive documentation through OpenAPI specifications:
- **Interactive docs**: http://localhost:9999/reference (when API server is running)
- **Main endpoints**:
  - `GET /`: Health check
  - `GET /list-dishes`: Get all dishes with filtering
  - `GET /list-serve-events`: Get serving schedule/history
  - `POST /create-dish`: Create new dish
  - `POST /serve-dish-variant`: Record serving event
  - And many more...

## Production Deployment

### Using Docker Compose
```bash
# Build Docker images
pnpm docker:build:hono-api
pnpm docker:build:nuxt-frontend

# Start production services
docker-compose up -d
```

Production URLs:
- Frontend: http://localhost:8080
- API: http://localhost:9999

### Manual Production Build
```bash
# Build for production
pnpm build

# Start API server
cd apps/hono-api
node dist/src/index.js

# Start frontend server (in another terminal)
cd apps/nuxt-frontend
node .output/server/index.mjs
```

## Testing and Validation

### Build Validation
```bash
# Ensure everything builds correctly
pnpm build

# Verify type safety
pnpm check-types

# Check code quality
pnpm lint
```

### Manual Testing
1. **API Health**: Visit http://localhost:9999 → should return health message
2. **API Docs**: Visit http://localhost:9999/reference → should show OpenAPI docs
3. **Database**: `curl http://localhost:9999/list-dishes` → should return `[]`
4. **Frontend**: Visit http://localhost:3000 → should load homepage
5. **Routes**: Test `/dishes` and `/calendar` pages

## Contributing

### Development Workflow
1. **Fork and clone** the repository
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Install dependencies**: `pnpm install --frozen-lockfile`
4. **Set up database**: Follow setup instructions above
5. **Make your changes** following the existing patterns
6. **Test thoroughly**:
   ```bash
   pnpm build
   pnpm check-types
   pnpm lint
   ```
7. **Test manually**: Start both servers and verify functionality
8. **Commit your changes**: Use clear, descriptive commit messages
9. **Push and create PR**: Follow PR template if available

### Code Standards
- **TypeScript**: All code must be properly typed
- **ESLint**: Code must pass linting (`pnpm lint`)
- **Build**: All changes must build successfully (`pnpm build`)
- **Type Safety**: No TypeScript errors (`pnpm check-types`)

### Adding New Features

#### API Endpoints
1. Create route file in `apps/hono-api/src/routes/`
2. Follow existing patterns using `@hono/zod-openapi`
3. Update database schema if needed in `apps/hono-api/src/database/schema/`
4. Generate and apply migrations:
   ```bash
   cd apps/hono-api
   npx drizzle-kit generate
   npx drizzle-kit migrate
   ```

#### Frontend Pages/Components
1. Create components in `apps/nuxt-frontend/app/components/`
2. Create pages in `apps/nuxt-frontend/app/pages/`
3. Use existing composables and utilities
4. Follow Vue 3 Composition API patterns

### Troubleshooting

#### Common Issues
- **Fonts error during build**: Expected network error in sandboxed environments - doesn't affect functionality
- **Sentry warnings**: Expected when `SENTRY_AUTH_TOKEN` not provided - doesn't affect build
- **Sharp warnings**: Expected native binary warnings - doesn't affect functionality
- **Port conflicts**: Ensure ports 3000 and 9999 are available
- **Database errors**: Run `npx drizzle-kit migrate` to ensure schema is up to date

#### Getting Help
- Check existing issues in the repository
- Review the code for similar implementations
- Test changes thoroughly before submitting PRs

## License

[License information to be added]

## Changelog

See individual application changelogs:
- [API Changelog](apps/hono-api/CHANGELOG.md)
- [Frontend Changelog](apps/nuxt-frontend/CHANGELOG.md)