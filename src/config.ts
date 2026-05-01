/** Figma personal access token (server-only). Prefer `FIGMA_ACCESS_TOKEN`. */
export function getFigmaToken(): string | undefined {
  return process.env.FIGMA_ACCESS_TOKEN?.trim();
}

/** If set, all `/api/figma/*` routes require `Authorization: Bearer <key>` or `x-api-key`. */
export function getOptionalApiKey(): string | undefined {
  return process.env.AMBI_API_KEY?.trim();
}

export function getPort(): number {
  const p = Number(process.env.PORT);
  return Number.isFinite(p) && p > 0 ? p : 3000;
}
