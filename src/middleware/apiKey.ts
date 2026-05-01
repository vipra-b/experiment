import type { MiddlewareHandler } from "hono";
import { getOptionalApiKey } from "../config.js";

export const optionalApiKey: MiddlewareHandler = async (c, next) => {
  const expected = getOptionalApiKey();
  if (!expected) return next();

  const auth = c.req.header("authorization")?.trim();
  const bearer =
    auth?.toLowerCase().startsWith("bearer ")
      ? auth.slice(7).trim()
      : undefined;
  const apiKeyHeader = c.req.header("x-api-key")?.trim();
  const provided = bearer ?? apiKeyHeader;

  if (!provided || provided !== expected) {
    return c.json(
      { error: "unauthorized", detail: "Invalid or missing API key" },
      401
    );
  }

  await next();
};
