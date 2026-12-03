import type { NextConfig } from "next";
import { services } from "./content/services";
import { software } from "./content/software";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy.
 *
 * The site is statically rendered, so we use a header-based CSP rather than
 * per-request nonces (nonces would force every page to render dynamically).
 * Next.js still emits small inline bootstrap scripts, which is why
 * script-src needs 'unsafe-inline'. Everything else is locked to our own origin
 * plus the few third parties the plan calls for:
 *   - challenges.cloudflare.com : Turnstile spam check on forms (Phase 4)
 *   - www.google.com            : embedded Google Map on /contact
 *   - va.vercel-scripts.com     : Vercel Analytics (Phase 6, if enabled)
 * Add a host here only when a feature actually needs it.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://va.vercel-scripts.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self' https://challenges.cloudflare.com https://va.vercel-scripts.com",
  "frame-src https://challenges.cloudflare.com https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/**
 * Unknown /services/<slug> and /software/<slug> URLs must return HTTP 404. With Cache Components the
 * page's own notFound() runs after the static shell is sent (status 200, a "soft
 * 404") and `dynamicParams = false` isn't available, so unknown slugs are
 * rewritten to a path that doesn't exist before the route is matched.
 */
const notOneOf = (items: { slug: string }[]) =>
  `((?!(?:${items.map((x) => `${x.slug}$`).join("|")}))[^/]+)`;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Internal previews exist in development only
        ...(isDev ? [] : [{ source: "/dev/:path*", destination: "/404-dev" }]),
        {
          source: `/services/:slug${notOneOf(services)}`,
          destination: "/404-unknown-service",
        },
        {
          source: `/software/:slug${notOneOf(software)}`,
          destination: "/404-unknown-software",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
