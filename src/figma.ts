const FIGMA_V1 = "https://api.figma.com/v1";

export type FigmaErrorBody = {
  status?: number;
  err?: string;
  message?: string;
};

export class FigmaApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = "FigmaApiError";
    this.status = status;
    this.body = body;
  }
}

export async function figmaGetJson(
  pathname: string,
  token: string,
  searchParams?: Record<string, string | undefined>
): Promise<unknown> {
  const url = new URL(`${FIGMA_V1}${pathname}`);
  if (searchParams) {
    for (const [k, v] of Object.entries(searchParams)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    }
  }

  const res = await fetch(url, {
    headers: { "X-Figma-Token": token },
  });

  const text = await res.text();
  let body: unknown;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }

  if (!res.ok) {
    const msg =
      typeof body === "object" &&
      body !== null &&
      "err" in body &&
      typeof (body as FigmaErrorBody).err === "string"
        ? (body as FigmaErrorBody).err!
        : `Figma request failed (${res.status})`;
    throw new FigmaApiError(res.status, msg, body);
  }

  return body;
}
