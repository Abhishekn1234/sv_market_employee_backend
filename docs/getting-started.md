# Getting Started

This guide will help you set up and run the `sv_marketplace_worker_api` project locally.

## Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: (Version 18+ recommended)
- **Redis**: Required for WebSocket adapter and caching.
- **MongoDB**: The application uses Mongoose, so a MongoDB instance is required.

## Installation

1.  Clone the repository (if you haven't already):
    ```bash
    git clone <repository-url>
    cd sv_marketplace_worker_api
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Configuration

1.  Create a `.env` file in the root directory. You can copy the structure from a `.env.example` if one exists, or ensure the following variables are set (based on usage in the code):
    ```env
    PORT=3000
    # Database connection string
    MONGODB_URI=mongodb://localhost:27017/your_database
    # Redis configuration
    REDIS_HOST=localhost
    REDIS_PORT=6379
    # JWT Secret
    JWT_SECRET=your_jwt_secret
    ```

## Running the Application

### Development
To run the application in development mode with hot-reloading:
```bash
npm run start:dev
```

### Debug Mode
To run in debug mode:
```bash
npm run start:debug
```

### Production
To build and run the production version:
```bash
npm run build
npm run start:prod
```

## Running Tests

To run unit tests:
```bash
npm run test
```

To run end-to-end (e2e) tests:
```bash
npm run test:e2e
```
