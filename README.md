# Online Bidding REST API

A RESTful API for an online bidding platform that allows users to create listings, place bids, manage watchlists, and close auctions.

## Technologies

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JSON Web Tokens (JWT)
- bcrypt
- Express Validator
- Swagger/OpenAPI

## Features

- User registration and authentication
- Password hashing with bcrypt
- Role-based authorization
- Category and listing management
- Listing filtering, sorting, and pagination
- Bid validation and auction closure
- Transactional updates when accepting and rejecting bids
- Personal watchlists
- Request validation and centralized error handling
- Interactive API documentation

## Architecture

The application follows a five-layer architecture to separate responsibilities and maintain an organized codebase.

| Layer | Responsibility |
| --- | --- |
| Routes | Defines API endpoints |
| Middleware | Handles authentication, authorization, and validation |
| Controllers | Processes HTTP requests and responses |
| Services | Implements business logic |
| Repositories | Manages database operations |

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Categories

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/categories` | Retrieve all categories |
| GET | `/api/categories/:id` | Retrieve a specific category |
| POST | `/api/categories` | Create a category |
| PUT | `/api/categories/:id` | Update a category |

### Listings and Bids

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/listings` | Retrieve listings |
| GET | `/api/listings/:id` | Retrieve a specific listing |
| POST | `/api/listings` | Create a listing |
| PUT | `/api/listings/:id` | Update a listing |
| DELETE | `/api/listings/:id` | Delete a listing |
| POST | `/api/listings/:id/bids` | Place a bid |
| PATCH | `/api/listings/:id/status` | Close a listing |

### Watchlist

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/watchlist` | Retrieve the authenticated user's watchlist |
| POST | `/api/watchlist/:listingId` | Add a listing to the watchlist |
| DELETE | `/api/watchlist/:listingId` | Remove a listing from the watchlist |

## Local Setup

### Prerequisites

- Node.js 24
- npm
- PostgreSQL
- Git

### Installation

1. Clone the repository.

   ```bash
   git clone https://github.com/richiejarboe/online-bidding-api.git
   cd online-bidding-api
   ```

2. Install dependencies.

   ```bash
   npm ci
   ```

3. Create a PostgreSQL development database.

4. Create a `.env` file using `.env.example` and configure your database connection string, JWT secret, and other environment variables.

5. Apply database migrations and generate the Prisma client.

   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

6. Start the development server.

   ```bash
   npm run dev
   ```

## Development Data

The seed script provides demonstration users, categories, and listings for local development and testing.

To populate a disposable development database, run:

```bash
node --env-file=.env prisma/seed.js
```

**Warning:** The seed script removes existing database records before inserting demonstration data. Only execute it against a disposable development database. The demonstration credentials are not intended for production use.

## API Documentation

Interactive API documentation is available through Swagger UI at:

http://localhost:3000/api-docs

Protected endpoints require a valid JWT bearer token, which can be obtained through the login endpoint.

## Project Background

Developed as a backend development final project at the University of North Carolina at Charlotte.

The project demonstrates REST API development, layered architecture, relational database management, authentication, authorization, and application deployment. The original application was deployed using Render during development.

This repository is a portfolio copy intended for local development and demonstration.
