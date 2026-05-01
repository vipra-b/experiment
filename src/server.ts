import "dotenv/config";
import { serve } from "@hono/node-server";
import { app } from "./app.js";
import { getPort } from "./config.js";

const port = getPort();
serve({ fetch: app.fetch, port }, () => {
  console.log(`ambi backend http://localhost:${port}/api/health`);
});
