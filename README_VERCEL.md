Deploying the frontend to Vercel

This repository contains two main parts:

- `frontend/` — Next.js app (recommended for Vercel)
- `node/` — Express API server that connects to MongoDB (deploy separately)

Recommended steps to deploy the Next.js frontend to Vercel

1. Create a Vercel account and log in.
2. From the Vercel dashboard, click "New Project" → "Import Git Repository" and select this repo.
3. In the project settings, set the "Root Directory" to `frontend`.
4. Vercel will auto-detect Next.js. Default build command: `npm run build` and output directory: `.next`.
5. Set any environment variables needed by your Next app (none required for basic static frontend).
6. Deploy — Vercel will run the `build` step and host the app.

Notes on the API server

- The Express API in `node/` requires a running MongoDB instance and environment vars (`MONGODB_URI`, `JWT_SECRET`).
- Deploy the API separately to a platform that supports long-running Node processes (Render, Railway, or a VPS), or port the routes to Next.js serverless functions.

Quick local commands

```bash
# build frontend
npm --prefix frontend install
npm --prefix frontend run build

# run frontend locally (production mode)
npm --prefix frontend run start
```
