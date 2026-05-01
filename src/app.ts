import { Hono } from "hono";
import { cors } from "hono/cors";
import { getFigmaToken } from "./config.js";
import { FigmaApiError, figmaGetJson } from "./figma.js";
import { optionalApiKey } from "./middleware/apiKey.js";
import { serveStatic } from "@hono/node-server/serve-static";

const api = new Hono();

api.get("/health", (c) =>
  c.json({
    ok: true,
    service: "ambi",
    figma: { configured: Boolean(getFigmaToken()) },
  })
);

const figma = new Hono();
figma.use("*", optionalApiKey);

figma.get("/files/:fileKey", async (c) => {
  const token = getFigmaToken();
  if (!token) {
    return c.json(
      {
        error: "configuration",
        detail: "FIGMA_ACCESS_TOKEN is not set on the server",
      },
      503
    );
  }

  const fileKey = c.req.param("fileKey");
  const { ids, depth, geometry, version, plugin_data } = c.req.query();

  try {
    const data = await figmaGetJson(`/files/${encodeURIComponent(fileKey)}`, token, {
      ids,
      depth,
      geometry,
      version,
      plugin_data,
    });
    return c.json(data);
  } catch (e) {
    if (e instanceof FigmaApiError) {
      return c.json({ error: "figma", detail: e.message, body: e.body }, e.status as 400);
    }
    throw e;
  }
});

figma.get("/images/:fileKey", async (c) => {
  const token = getFigmaToken();
  if (!token) {
    return c.json(
      {
        error: "configuration",
        detail: "FIGMA_ACCESS_TOKEN is not set on the server",
      },
      503
    );
  }

  const fileKey = c.req.param("fileKey");
  const {
    ids,
    format,
    scale,
    svg_outline,
    svg_include_id,
    svg_include_node_id,
    svg_simplify_stroke,
    use_absolute_bounds,
    version,
  } = c.req.query();

  if (!ids?.trim()) {
    return c.json({ error: "bad_request", detail: "Query `ids` is required" }, 400);
  }

  try {
    const data = await figmaGetJson(`/images/${encodeURIComponent(fileKey)}`, token, {
      ids,
      format,
      scale,
      svg_outline,
      svg_include_id,
      svg_include_node_id,
      svg_simplify_stroke,
      use_absolute_bounds,
      version,
    });
    return c.json(data);
  } catch (e) {
    if (e instanceof FigmaApiError) {
      return c.json({ error: "figma", detail: e.message, body: e.body }, e.status as 400);
    }
    throw e;
  }
});

figma.get("/comments/:fileKey", async (c) => {
  const token = getFigmaToken();
  if (!token) {
    return c.json(
      {
        error: "configuration",
        detail: "FIGMA_ACCESS_TOKEN is not set on the server",
      },
      503
    );
  }

  const fileKey = c.req.param("fileKey");
  const { as_md } = c.req.query();

  try {
    const data = await figmaGetJson(
      `/files/${encodeURIComponent(fileKey)}/comments`,
      token,
      { as_md }
    );
    return c.json(data);
  } catch (e) {
    if (e instanceof FigmaApiError) {
      return c.json({ error: "figma", detail: e.message, body: e.body }, e.status as 400);
    }
    throw e;
  }
});

api.route("/figma", figma);

export const app = new Hono();
app.use("*", cors());

app.route("/api", api);

/** Browser landing (`public/index.html`); Vercel also serves this file at `/` from the `public/` folder. */
app.use(
  "*",
  serveStatic({
    root: "./public",
    index: "index.html",
  })
);

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "internal", detail: "Unexpected server error" }, 500);
});
