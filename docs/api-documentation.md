# API Documentation

The `sv_marketplace_worker_api` provides a comprehensive API documented using Swagger (OpenAPI).

## Swagger UI

When the application is running, you can access the interactive Swagger UI at:
http://localhost:3000/api/docs

This UI allows you to explorer the available endpoints, see the expected request and response formats, and even try out requests directly from your browser.

## JSON Documentation

The raw OpenAPI JSON definition is available at:
http://localhost:3000/api/docs-json

This can be useful for importing into tools like Postman or generating client SDKs.

## Authentication

Most endpoints require authentication. The API uses Bearer Token authentication.
1.  Obtain a JWT token by logging in via the `/auth/login` endpoint (or equivalent).
2.  In Swagger UI, click the "Authorize" button and enter your token.
3.  In other clients, add the `Authorization` header:
    ```
    Authorization: Bearer <your_token>
    ```

## Validation

The API enforces validation rules on incoming requests. If you send invalid data, you will receive a `400 Bad Request` response with details about the validation errors.
