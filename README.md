# Dog Adoption Platform API

An Express and MongoDB API for registering users, logging in, adding dogs, viewing registered or adopted dogs, adopting dogs, and deleting owned dog listings.

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- Mocha, Chai, and Supertest for tests

## Project Structure

- `app.js`: Express app setup, middleware, routes, and server start.
- `db.js`: MongoDB connection setup.
- `controllers/`: Request handlers for authentication and dog resources.
- `models/`: Mongoose models.
- `routes/`: API route definitions.
- `middlewares/`: Authentication and authorization middleware.
- `tests/`: API tests.

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

Update `.env` with your MongoDB connection string and JWT secret.

Start the server:

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

## Environment Variables

```env
MONGODB_URI=your-mongodb-connection-string
PORT=4000
JWT_SECRET=your-long-random-secret
```

## API Routes

- `POST /signup`: Create a user account.
- `POST /login`: Log in and receive an auth cookie.
- `POST /dogs`: Register a dog for adoption.
- `POST /dogs/:id/adopt`: Adopt a dog.
- `GET /dogs/registered`: Get dogs registered by the logged-in user.
- `GET /dogs/adopted`: Get dogs adopted by the logged-in user.
- `DELETE /dogs/:id`: Delete a dog registered by the logged-in user.

## Tests

Run the test suite:

```bash
npm test
```

## Notes Before Publishing

Do not commit your real `.env` file. This repo includes `.env.example` so others know which variables they need to create locally.
