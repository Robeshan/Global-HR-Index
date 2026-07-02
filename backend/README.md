# HR Vendor Directory Backend

This directory houses the server-side architecture, API logic, database schemas, and integration services. 

## Folder Structure

```
/backend
├── controllers/      # Route controllers and request handlers (e.g., auth, company claims)
├── models/           # Database schemas, models, and ORM setups (e.g., PostgreSQL / Spanner)
├── routes/           # Express API endpoints and middleware definitions
├── services/         # Third-party integrations (e.g., Google GenAI SDK, payment services)
└── utils/            # Shared server-side helper functions and logging utilities
```

## How to Enable Full-Stack mode

To run this React application with a fully integrated Node/Express backend on port `3000`, follow these standard procedures:

1. Create a `server.ts` entrypoint in the root directory.
2. Update `"dev"`, `"build"`, and `"start"` scripts in your `package.json` to configure Express + Vite middleware, as outlined in the React/Vite guidelines.
3. Proxy frontend API calls to `/api/*` routes.
