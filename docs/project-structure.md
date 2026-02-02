# Project Structure

This document outlines the structure of the `sv_marketplace_worker_api` project and describes the purpose of key directories and modules.

## Directory Structure

```
sv_marketplace_worker_api/
├── src/                    # Application source code
│   ├── modules/            # Feature modules
│   │   ├── auth/           # Authentication logic (JWT, Strategies)
│   │   ├── booking/        # Booking management
│   │   ├── categories/     # Service categories
│   │   ├── redis/          # Redis integration
│   │   ├── services/       # Service management
│   │   ├── socket/         # WebSocket gateway and adapters
│   │   ├── user/           # User management
│   │   └── worker/         # Worker-specific logic
│   ├── app.module.ts       # Root module
│   └── main.ts             # Application entry point
├── test/                   # End-to-end tests
├── dist/                   # Compiled output
├── .env                    # Environment variables
├── package.json            # Dependencies and scripts
└── README.md               # Project overview
```

## Key Modules

### Auth
Handles user authentication and authorization. It implementation JWT strategies for securing endpoints.

### Booking
Manages the lifecycle of service bookings. This likely includes creating bookings, assigning workers, and handling booking status updates.

### Worker
Contains logic specific to the "Worker" entity in the marketplace. This might include worker profiles, availability, and specific actions a worker can perform.

### Socket
Manages real-time communication using Socket.IO.
- **RedisIOAdapter**: This project uses Redis as a WebSocket adapter, allowing for scalability across multiple instances.

### Redis
Provides a module for interacting with Redis, likely used for caching or session management in addition to the WebSocket adapter.

## Configuration
The project uses `@nestjs/config` for configuration management. Environment variables are loaded from the `.env` file.
