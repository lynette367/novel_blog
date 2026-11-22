import siteConfig from "../site.config";

export const SITE_NAME = siteConfig.name;

function cleanUrl(url: string): string {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export const SITE_URL = cleanUrl(siteConfig.url);

// Default Open Graph image hosted on Sanity CDN (migrating-to-the-jurassic)
export const DEFAULT_OG_IMAGE =
  "https://cdn.sanity.io/images/lke4t7vu/production/04de79daf0d46a8db651fc1d59568d451ef5f925-1408x768.jpg?w=1200&h=630&fit=crop&fm=webp&q=85";

export function absoluteUrl(path = "/"): string {
  if (!path.startsWith("/")) {
    path = `/${path}`;
  }
  return `${SITE_URL}${path}`;
}
