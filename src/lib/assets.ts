const LOVABLE_ASSETS_ORIGIN =
  "https://id-preview--d5789eba-73c1-456c-a0d9-78ddb4e26860.lovable.app";

/**
 * Resolves an asset URL so that Lovable assets (/__l5e/...) load reliably
 * whether running in local development, on Lovable preview, or deployed to Vercel/production.
 */
export function resolveAssetUrl(url?: string | null): string {
  if (!url) return "";
  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  ) {
    return url;
  }
  if (url.startsWith("/__l5e/")) {
    return `${LOVABLE_ASSETS_ORIGIN}${url}`;
  }
  return url;
}
