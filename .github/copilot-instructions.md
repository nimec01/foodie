# Foodie - Recipe Management Application

Foodie is a full-stack recipe management application built with a Nuxt.js frontend and Hono API backend, using SQLite with Drizzle ORM for data management. The application allows users to manage dishes, variants, recipes, and serving schedules through a modern web interface.

Always reference these instructions first and fallback to search or bash commands only when you encounter unexpected information that does not match the info here.

## Working Effectively

### Prerequisites and Setup
- Ensure Node.js v20+ is installed
- Install pnpm package manager: `npm install -g pnpm`
- Navigate to repository root: `/home/runner/work/foodie/foodie`

### Bootstrap, Build, and Test the Repository
```bash
# Install dependencies (1m 38s - NEVER CANCEL)
pnpm install --frozen-lockfile
# Set timeout to 3+ minutes for this command

# Build all applications (1m 0s - NEVER CANCEL) 
pnpm build
# Set timeout to 3+ minutes for this command

# Run type checking (26s - NEVER CANCEL)
pnpm check-types
# Set timeout to 2+ minutes for this command

# Run linting (21s - NEVER CANCEL)
pnpm lint
# Set timeout to 2+ minutes for this command
```

### Database Setup
```bash
# Navigate to API directory
cd apps/hono-api

# Copy environment configuration
cp .env.example .env

# Run database migrations (automatically creates SQLite database)
npx drizzle-kit migrate
# Takes ~1 second, database file will be created at: database.sqlite
```

### Development Servers

#### Start API Server (Backend)
```bash
cd apps/hono-api
pnpm dev
# Runs on http://localhost:9999
# API documentation available at: http://localhost:9999/reference
# Main endpoint: http://localhost:9999 returns: {"message":"This is Foodie API 🍟"}
```

#### Start Frontend Server
```bash
cd apps/nuxt-frontend
NUXT_PUBLIC_API_URL=http://localhost:9999 pnpm dev
# Runs on http://localhost:3000
# Requires API server to be running first
```

### Production Build Testing
```bash
# Build for production
pnpm build

# Preview frontend production build
cd apps/nuxt-frontend
pnpm preview
```

## Validation

### Always Run These Validation Steps After Making Changes
1. **ALWAYS build and test your changes** - run `pnpm build` and `pnpm check-types`
2. **Start both servers** and verify they start without errors
3. **Test API endpoints**: Visit `http://localhost:9999/reference` for API documentation
4. **Test frontend pages**: 
   - Homepage: `http://localhost:3000`
   - Dishes: `http://localhost:3000/dishes` 
   - Calendar: `http://localhost:3000/calendar`
5. **Run linting before committing**: `pnpm lint`

### End-to-End Testing Scenarios
- **API Health Check**: `curl http://localhost:9999` should return `{"message":"This is Foodie API 🍟"}`
- **Database Connection**: `curl http://localhost:9999/list-dishes` should return `[]` (empty array)
- **Frontend Rendering**: All pages should load with proper titles (e.g., "Foodie - Gerichte" for dishes page)

### Docker Build (Known Limitation)
- Docker builds fail in sandboxed environments due to network restrictions
- Use `pnpm docker:build:hono-api` and `pnpm docker:build:nuxt-frontend` for local Docker testing
- For production deployment, these work in environments with full internet access

## Architecture and Technology Stack

### Applications Structure
```
apps/
├── hono-api/          # Backend API server (Hono.js + TypeScript)
├── nuxt-frontend/     # Frontend web application (Nuxt.js + Vue 3)
```

### Key Technologies
- **Frontend**: Nuxt.js 4.1.2, Vue 3, TailwindCSS, DaisyUI
- **Backend**: Hono.js 4.9.7, Node.js
- **Database**: SQLite with Drizzle ORM
- **Build System**: Turbo (monorepo), pnpm workspaces
- **Linting**: ESLint with @antfu/eslint-config
- **TypeScript**: Full type safety across the stack

### Database Schema
- **Dishes**: Main entity with name, description, type
- **Dish Variants**: Different versions of dishes
- **Serve Events**: Schedule/history of when dishes were served
- **Recipes**: Instructions for dish variants

### API Endpoints
- `GET /`: Health check
- `GET /list-dishes`: Get all dishes with filtering options
- `GET /list-serve-events`: Get serving schedule/history
- `GET /reference`: OpenAPI documentation (Scalar UI)
- Various CRUD operations for dishes, variants, and serve events

## Environment Configuration

### API Environment Variables (.env in apps/hono-api/)
```
NODE_ENV=development
PORT=9999
LOG_LEVEL=debug
DATA_DIRECTORY=./data
DATABASE_URL=file:database.sqlite
```

### Frontend Environment Variables
```
NUXT_PUBLIC_API_URL=http://localhost:9999
```

## Common Development Tasks

### Adding New API Endpoints
1. Create new route file in `apps/hono-api/src/routes/`
2. Follow existing patterns using `@hono/zod-openapi`
3. Update database schema if needed in `apps/hono-api/src/database/schema/`
4. Run `npx drizzle-kit generate` to create migrations
5. Run `npx drizzle-kit migrate` to apply migrations

### Database Operations
```bash
cd apps/hono-api

# Generate new migration after schema changes
npx drizzle-kit generate

# Apply migrations
npx drizzle-kit migrate

# Open database studio (visual interface)
npx drizzle-kit studio
```

### Troubleshooting

#### Build Failures
- **Fonts error**: Expected network error for Google Fonts in sandboxed environments - does not affect functionality
- **Sentry warnings**: Expected when `SENTRY_AUTH_TOKEN` is not provided - does not affect build
- **Sharp warnings**: Expected native binary warnings - does not affect functionality

#### Development Server Issues
- **API not starting**: Check if port 9999 is available
- **Frontend not connecting to API**: Ensure `NUXT_PUBLIC_API_URL` is set correctly
- **Database errors**: Run `npx drizzle-kit migrate` to ensure database is up to date

## File Structure Reference

### Repository Root
```
├── package.json              # Root package.json with scripts
├── pnpm-workspace.yaml       # Workspace configuration  
├── turbo.json               # Build pipeline configuration
├── docker-compose.yml       # Production deployment setup
├── .github/workflows/       # CI/CD workflows
└── apps/                    # Application directories
```

### Frequently Modified Files
- `apps/hono-api/src/routes/` - API endpoint definitions
- `apps/hono-api/src/database/schema/` - Database schema
- `apps/nuxt-frontend/pages/` - Frontend page components
- `apps/nuxt-frontend/components/` - Reusable Vue components

## CI/CD Pipeline

The repository uses GitHub Actions with the following validations:
- Build all applications
- Type checking with TypeScript
- Linting with ESLint
- Uses Node.js LTS and pnpm

Always ensure your changes pass these validations locally before committing.