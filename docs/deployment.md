# Deployment

This guide covers the steps to deploy the `sv_marketplace_worker_api` to a production environment.

## Building for Production

1.  **Build the application**:
    Run the build command to compile the TypeScript code into the `dist` directory:
    ```bash
    npm run build
    ```

2.  **Verify the output**:
    Ensure the `dist` directory is created and contains the compiled JavaScript files.

## Environment Variables

Ensure your production environment has the necessary environment variables set. Refer to the `.env` file structure or `getting-started.md` for the required variables.

**Important**: In production, ensure:
- `NODE_ENV` is set to `production`.
- Database credentials are secure.
- `JWT_SECRET` is strong and kept secret.

## Running in Production

To run the compiled application:
```bash
npm run start:prod
```

This command runs `node dist/main`, which executes the compiled entry point.

## Process Management

For production, it is recommended to use a process manager like PM2 to keep the application alive and handle restarts.

```bash
npm install -g pm2
pm2 start dist/main.js --name worker-api
```

## Infrastructure Requirements

- **Redis**: Ensure a production-ready Redis instance is available.
- **Database**: Use a managed MongoDB service or a secured self-hosted instance.
