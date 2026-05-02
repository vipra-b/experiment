import { handle } from "hono/vercel";
import { ambiApp } from "../src/app-core.js";

/** Vercel serverless only: no `@hono/node-server` static middleware. */
export default handle(ambiApp);
