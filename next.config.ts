import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Slugs de servicios retirados en el swap al catálogo de 29 servicios (familia).
// Cada uno se redirige (301) a su equivalente más cercano para preservar el
// link-equity y evitar 404 en URLs ya indexadas o enlazadas externamente.
const RETIRED_SERVICE_SLUGS: Record<string, string> = {
  urologia: "salud-hombre",
  "planificacion-familiar": "anticonceptivos",
  "infecciones-vaginales": "ginecologia",
  "vacunas-anticonceptivas": "anticonceptivos",
  laboratorio: "examenes-sangre",
  // Sin equivalente exacto -> hub de medicina general (condiciones crónicas)
  "examenes-generales": "condiciones-cronicas",
  "medicina-familiar": "condiciones-cronicas",
  "dolores-musculares": "condiciones-cronicas",
};

const nextConfig: NextConfig = {
  images: {
    // Optimizador de Vercel desactivado: la cuenta tiene topada la cuota de
    // Image Optimization (/_next/image devuelve 402
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED). Loader propio (receta de 529):
    // sirve las variantes pregeneradas de public/images
    // (scripts/generate-image-variants.mjs, en prebuild; manifiesto en
    // src/lib/image-variants.json) para que next/image emita srcset y el móvil
    // no descargue el archivo de escritorio. Lo que no está en el manifiesto
    // (remotas, PNG/JPG) se sirve tal cual.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [384, 640, 828, 1080, 1376],
    imageSizes: [128, 256, 512],
    qualities: [60, 75, 80],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    optimizePackageImports: [
      "@phosphor-icons/react",
      "lucide-react",
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-select",
    ],
  },
  async redirects() {
    // localePrefix: "as-needed" -> ES sin prefijo (/services/...),
    // EN con prefijo (/en/services/...). Cubrimos ambos.
    // La copia en *.vercel.app de producción respondía 200 y Google la usaba para
    // descubrir URLs (2026-12-16): se manda al dominio con 308. Solo este host exacto,
    // así las vistas previas de Vercel siguen funcionando.
    const hostRedirect = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "clinica-hispana-la-caridad.vercel.app" }],
      destination: "https://www.chlacaridad.com/:path*",
      permanent: true,
    };
    return [hostRedirect, ...Object.entries(RETIRED_SERVICE_SLUGS).flatMap(([from, to]) => [
      {
        source: `/services/${from}`,
        destination: `/services/${to}`,
        permanent: true,
      },
      {
        source: `/en/services/${from}`,
        destination: `/en/services/${to}`,
        permanent: true,
      },
    ])];
  },
  async headers() {
    return [
      {
        // services: el nombre va atado al slug y no cambia. Un año, inmutable.
        source: "/images/services/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // promotions: el nombre va atado al slug y no cambia. Un año, inmutable.
        source: "/images/promotions/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // blog: el nombre va atado al slug y no cambia. Un año, inmutable.
        source: "/images/blog/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // avatars: el nombre va atado al slug y no cambia. Un año, inmutable.
        source: "/images/avatars/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Logo, hero y og:image sí pueden cambiar: una semana con
        // stale-while-revalidate. `:file` sin asterisco casa un solo segmento,
        // así que no pisa las carpetas de arriba.
        source: "/images/:file",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.callrail.com https://js.callrail.com https://va.vercel-scripts.com https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://connect.facebook.net https://www.facebook.com https://*.facebook.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https://lh3.googleusercontent.com https://maps.googleapis.com https://maps.gstatic.com https://maps.google.com https://www.google.com https://www.google-analytics.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.facebook.com",
              "connect-src 'self' https://analytics.google.com https://*.analytics.google.com https://*.google-analytics.com https://vitals.vercel-insights.com https://*.vercel-analytics.com https://cdn.callrail.com https://js.callrail.com https://api.callrail.com https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://www.facebook.com https://connect.facebook.net https://api.facebook.com https://graph.facebook.com https://*.facebook.com",
              "frame-src 'self' https://www.google.com https://maps.google.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(nextConfig);
