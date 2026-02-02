# SV Marketplace Worker API

Welcome to the **SV Marketplace Worker API**. This is the backend service designed to manage worker-related operations for the SV Marketplace platform. It is built with [NestJS](https://nestjs.com/) and provides a robust, scalable architecture for handling bookings, worker profiles, and real-time communication.

## 🚀 Key Features

- **NestJS Architecture**: Modular and scalable backend structure.
- **MongoDB Integration**: Uses Mongoose for data modeling.
- **Real-time Updates**: Integrated WebSocket gateway using Socket.IO and Redis adapter.
- **Secure Authentication**: JWT-based authentication strategies.
- **API Documentation**: Auto-generated Swagger documentation.

## 📚 Documentation

We have detailed documentation available in the `docs/` directory:

- **[Quick Start](docs/getting-started.md)**: Steps to set up and run the project locally.
- **[Project Structure](docs/project-structure.md)**: Overview of the codebase layout and key modules.
- **[API Documentation](docs/api-documentation.md)**: How to access and use the Swagger UI.
- **[Deployment](docs/deployment.md)**: Guide for building and deploying to production.

## 🛠️ Quick Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run start:dev
    ```

3.  **Access API Docs**:
    Open [http://localhost:3000/api/docs](http://localhost:3000/api/docs) in your browser.

## License

This project is [MIT licensed](LICENSE).
