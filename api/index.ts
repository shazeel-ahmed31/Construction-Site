import { createApp } from "../server/_core/app";

/**
 * Vercel serverless entry. All /api/* requests are rewritten here by
 * vercel.json. The Express app handles tRPC, health and platform config.
 * Static assets and the SPA are served by Vercel from dist/public.
 */
const app = createApp();

export default app;
