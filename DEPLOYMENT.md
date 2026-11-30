# Docker deployment

Requirements: Docker Engine and Docker Compose v2.

From the repository root:

```sh
docker compose up -d --build
docker compose ps
curl -f http://127.0.0.1:8080/healthz
```

The service binds to localhost:8080 by default. Configure an existing HTTPS reverse proxy to forward the public domain to http://127.0.0.1:8080. The application uses React Router; Nginx serves index.html for client-side routes.

To change the host port, set APP_PORT in the shell or in a Compose .env file. BIND_ADDRESS defaults to 127.0.0.1. Use 0.0.0.0 only if direct external access is intended and protected appropriately. Use HTTPS for production login and financial operations.

The browser calls the existing authentication and financial API domains directly. Configure their CORS allowlists for the deployed frontend origin. No backend or database is included.

To update:

```sh
git pull --ff-only origin main
docker compose up -d --build
```

To view logs:

```sh
docker compose logs -f webts-ui-admin
```
