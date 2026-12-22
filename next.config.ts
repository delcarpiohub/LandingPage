import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

// NEXT_PUBLIC_ se incorpora al bundle del cliente durante el build. No se
// permite usar la key pública de prueba como respaldo en producción: un build
// sin la configuración real debe detenerse, no publicar un challenge que
// siempre aprueba.
if (isProduction && !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
  throw new Error(
    "NEXT_PUBLIC_TURNSTILE_SITE_KEY debe configurarse para compilar en producción.",
  );
}

// Las site keys de prueba de Cloudflare (1x/2x/3x + ceros) no verifican a
// nadie. Se permiten en builds locales y previews, pero el despliegue
// productivo real de Vercel (VERCEL_ENV=production) debe detenerse si alguien
// las deja configuradas por error.
if (
  process.env.VERCEL_ENV === "production" &&
  /^[123]x0{10,}/.test(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "")
) {
  throw new Error(
    "NEXT_PUBLIC_TURNSTILE_SITE_KEY es una key de prueba de Cloudflare; producción requiere la key real.",
  );
}

// CSP en modo enforcing (promovida desde Report-Only el 2026-08-31, sin
// violaciones tras auditar cada origen externo real del sitio: Google
// Translate y el iframe de Maps, ambos gateados por el consentimiento de
// cookies — ver src/lib/cookie-consent.ts). Inventario de orígenes: el sitio
// es self-contained (next/font self-hosted, imágenes/videos propios, el
// visor 360° de Marzipano sirve sus panoramas desde /tour/, todo WebGL en
// hilo principal sin workers) salvo Google Translate, Google Maps y Google
// Tag Manager / Google Analytics (2026-11-17, también gateado por el
// consentimiento; ver src/components/analytics/google-tag-manager.tsx). Antes
// de sumar cualquier script/iframe/fetch de terceros nuevo (bot-protection,
// analytics, etc.) hay que agregar su origen aquí primero o quedará
// bloqueado en producción, no solo reportado.
// `unsafe-inline` en script-src es requerido por los inline scripts de Next
// y el JSON-LD; eliminarlo exigiría infraestructura de nonces.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://challenges.cloudflare.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com https://translate.googleapis.com",
  "img-src 'self' data: https://www.gstatic.com https://fonts.gstatic.com https://www.google.com https://www.google.cl https://translate.googleapis.com https://www.google-analytics.com https://www.googletagmanager.com https://*.g.doubleclick.net",
  "font-src 'self' data:",
  "connect-src 'self' https://translate.googleapis.com https://translate-pa.googleapis.com https://clients5.google.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://*.g.doubleclick.net",
  "media-src 'self'",
  // www.google.com: iframe del mapa de Google Maps en /contacto
  // (contact-map-banner.tsx); translate.google.com: widget de Google
  // Translate; challenges.cloudflare.com: widget de Turnstile en los
  // formularios de contacto (src/components/security/turnstile-widget.tsx).
  // Requisito oficial de Cloudflare: solo script-src + frame-src, no
  // necesita connect-src salvo modo pre-clearance (no usado aquí).
  // https://developers.cloudflare.com/turnstile/reference/content-security-policy/
  "frame-src 'self' https://translate.google.com https://www.google.com https://challenges.cloudflare.com https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// En desarrollo la política sigue reportando cualquier origen no permitido,
// pero no bloquea el runtime de React ni HMR. El bundle de producción se
// entrega con la misma política en modo enforcing.
const cspHeaderName = isProduction
  ? "Content-Security-Policy"
  : "Content-Security-Policy-Report-Only";

const securityHeaders = [
  { key: cspHeaderName, value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

// Las fichas se visualizan desde la propia página del producto. Esta variante
// se limita a PDFs: permite el iframe de mismo origen sin permitir que otros
// sitios encuadren el documento ni debilitar la política del resto del sitio.
const pdfCsp = csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'");

const pdfSecurityHeaders = securityHeaders.map((header) => {
  if (header.key === cspHeaderName) {
    return { ...header, value: pdfCsp };
  }

  if (header.key === "X-Frame-Options") {
    return { ...header, value: "SAMEORIGIN" };
  }

  return header;
});

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // 90: fotos de industria, que con el 75 por defecto se veían degradadas.
  images: {
    qualities: [75, 90],
  },
  // Las 586 URLs del WordPress viejo (ver src/content/wordpress-legacy-redirects.ts)
  // siempre llevan slash final. Sin este flag, Next.js resuelve el slash
  // final ANTES de que corra `proxy.ts` (308 propio quitando la barra), y
  // solo en la segunda vuelta de red proxy.ts aplica el 301 al destino real
  // — dos saltos en vez de uno. Con el flag, proxy.ts normaliza la barra él
  // mismo solo para las rutas legacy que matchea su `config.matcher` (ver
  // src/proxy.ts) y resuelve en un solo salto.
  //
  // Para el resto del sitio esto NO reintroduce un 308 propio: se verificó
  // (build + start) que una ruta real pedida con slash final (ej.
  // "/contacto/", "/productos/thermo-icap-tqs/") sigue respondiendo 200
  // directo — el App Router matchea la ruta igual sin la barra. Lo único
  // que se pierde es la canonicalización automática de esos casos (antes
  // 308 a la versión sin slash); no se reimplementó a propósito porque no
  // era parte del encargo y el App Router ya no depende de ella para
  // funcionar.
  skipTrailingSlashRedirect: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/productos/:path(.*\\.pdf)",
        headers: pdfSecurityHeaders,
      },
    ];
  },
};

export default nextConfig;
