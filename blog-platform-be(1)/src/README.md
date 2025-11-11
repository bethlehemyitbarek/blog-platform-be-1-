# Blog Platform Backend

A comprehensive blog posting platform backend built with Node.js, Express, PostgreSQL, and Sequelize ORM.

## 🚀 Quick Start

### Prerequisites

- Node.js (v14+)
- PostgreSQL (v12+)
- pnpm (or npm)

### Installation

```bash
# Clone and setup
git clone <repo_url>
cd blog-platform-be

# Install dependencies
pnpm install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Setup database
pnpm run db:setup

# Start development server
pnpm run dev
```

### Environment Setup

Create `.env` file:

```env
NODE_ENV=development
PORT=3000
DB_NAME=blog_platform
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=7d
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

### Database Setup

```bash
# Create database
createdb blog_platform

# Setup tables
pnpm run db:setup

# Reset database (if needed)
pnpm run db:reset
```

### Generate JWT Secret

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🛠 Available Scripts

```bash
pnpm run dev          # Start development server
pnpm start           # Start production server
pnpm run db:setup    # Setup database tables
pnpm run db:reset    # Reset database (drops all tables)
pnpm test            # Run tests
pnpm run test:watch  # Run tests in watch mode
```

## 📚 API Documentation

Once running, access Swagger docs at: `http://localhost:3000/api-docs`

## 🗄 Database Schema

- **users** - User accounts and profiles
- **blogs** - Blog posts with content
- **comments** - Blog comments with threading
- **blog_ratings** - Blog ratings (1-5 stars)
- **likes** - Blog likes
- **follows** - User follow relationships

## 🛡 Security Features

- JWT Authentication
- Password hashing with bcrypt
- CORS protection
- Helmet.js security headers
- Rate limiting
- Input validation

## 🏗 Architecture

- **Repository Pattern** - Data access layer
- **Service Layer** - Business logic
- **MVC Pattern** - Controllers, Models, Routes
- **RESTful API** - Standard API design

Server runs on `http://localhost:3000`

---

_For detailed API documentation, visit `/api-docs` when server is running._
