import "./lib/load-env.server";
import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

const isTrackerPath = (pathname: string) =>
  pathname.startsWith("/track/") || pathname.startsWith("/api/track/");

function withCachePolicy(request: Request, response: Response): Response {
  const pathname = new URL(request.url).pathname;
  const privateResponse =
    !["GET", "HEAD"].includes(request.method) ||
    pathname === "/admin" ||
    pathname.startsWith("/author-audit") ||
    pathname.startsWith("/api/private-audit") ||
    pathname.startsWith("/api/admin/") ||
    isTrackerPath(pathname) ||
    response.headers.has("set-cookie") ||
    response.status >= 400;
  const isDocument = response.headers.get("content-type")?.includes("text/html");
  const excludeFromIndex =
    pathname === "/admin" ||
    pathname.startsWith("/author-audit") ||
    pathname.startsWith("/api/") ||
    isTrackerPath(pathname) ||
    response.status >= 400;
  if (!privateResponse && !isDocument && !excludeFromIndex) return response;
  const headers = new Headers(response.headers);
  // Client tracking pages are private: never indexed, links never followed.
  if (excludeFromIndex)
    headers.set("x-robots-tag", isTrackerPath(pathname) ? "noindex, nofollow" : "noindex");
  // Documents revalidate so a new deploy never points at stale route chunks.
  // Form actions, sessions and failures must never enter a shared cache.
  headers.set("cache-control", privateResponse ? "private, no-store" : "no-cache");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const { expertSiteTarget, handleExpertSite } = await import("./lib/expert-site.server");
      const target = expertSiteTarget(new URL(request.url));
      if (target) return handleExpertSite(request, target);
      if (new URL(request.url).pathname === "/expert/website-builder") {
        const { handleExpertBuilder } = await import("./lib/expert-builder.server");
        return handleExpertBuilder(request);
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withCachePolicy(request, await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "private, no-store",
        },
      });
    }
  },
};
