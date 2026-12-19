const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Ajustements Webpack pour pnpm et symlinks afin d'éviter
  // "Unable to snapshot resolve dependencies" en dev.
  // Limités au développement : en production, `resolve.symlinks = false`
  // fait refuser le paquet par Vercel ("invalid deployment package").
  webpack: (config, { dev }) => {
    if (!dev) return config;

    // Évite la résolution via symlinks (pnpm)
    config.resolve = config.resolve || {};
    config.resolve.symlinks = false;

    // Renforce la configuration snapshot pour pnpm
    config.snapshot = config.snapshot || {};
    const nodeModulesRegex = /[\\/]node_modules[\\/]/;
    const pnpmStoreRegex = /[\\/]node_modules[\\/]\\.pnpm[\\/]/;

    const managed = config.snapshot.managedPaths || [nodeModulesRegex];
    const immutable = config.snapshot.immutablePaths || [];

    // S'assure que le store pnpm est considéré immuable
    if (!immutable.some((r) => String(r) === String(pnpmStoreRegex))) {
      immutable.push(pnpmStoreRegex);
    }

    config.snapshot.managedPaths = managed;
    config.snapshot.immutablePaths = immutable;

    // Désactive le cache en DEV pour contourner l'avertissement de snapshot
    config.cache = false;

    return config;
  },
};

export default nextConfig;
