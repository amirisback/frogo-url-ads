// Shared site URL & basePath helpers for GitHub Pages static export

const rawSiteUrl =
  process.env.NEXT_PUBLIC_APP_URL?.trim() ||
  "https://amirisback.github.io/frogo-url-ads";
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const BASE_PATH =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

/**
 * Prefixes a root-relative static asset path with NEXT_PUBLIC_BASE_PATH
 * so files in /public resolve accurately on GitHub Pages subpaths.
 */
export function withBasePath(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${cleanPath}`;
}
