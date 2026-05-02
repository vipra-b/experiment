/** Local `@hono/node-server` runtime: attaches static `public/` (not used by Vercel). */

import { serveStatic } from "@hono/node-server/serve-static";

import { ambiApp } from "./app-core.js";

/** Browser landing (`public/index.html`); use Vercel's `public/` for static `/` separately. */
ambiApp.use("*", serveStatic({ root: "./public", index: "index.html" }));

export const app = ambiApp;
