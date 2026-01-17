import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ═══════════════════════════════════════════════════════════════
  // PERFORMANCE: Optimize for speed and caching
  // ═══════════════════════════════════════════════════════════════

  // Image optimization settings
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.roadmap.sh',
      },
    ],
    // Generate modern WebP format
    formats: ['image/avif', 'image/webp'],
  },

  // ═══════════════════════════════════════════════════════════════
  // REVALIDATION: ISR (Incremental Static Regeneration)
  // ═══════════════════════════════════════════════════════════════
  
  // Revalidate static pages every 24 hours
  // (handled via revalidatePath in API routes)

  // ═══════════════════════════════════════════════════════════════
  // COMPRESSION & OPTIMIZATION
  // ═══════════════════════════════════════════════════════════════
  
  // Enable gzip compression
  compress: true,

  // Optimize production builds
  productionBrowserSourceMaps: false, // Disable source maps in production

  // ═══════════════════════════════════════════════════════════════
  // HEADERS & SECURITY
  // ═══════════════════════════════════════════════════════════════
  
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
      {
        source: '/roadmaps/:slug',
        headers: [
          {
            key: 'Cache-Control',
            value: 's-maxage=86400, stale-while-revalidate=604800', // 1 day + 7 day stale
          },
        ],
      },
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable', // 1 year
          },
        ],
      },
    ];
  },

  // ═══════════════════════════════════════════════════════════════
  // REDIRECTS & REWRITES
  // ═══════════════════════════════════════════════════════════════
  
  async redirects() {
    return [
      {
        source: '/old-roadmap',
        destination: '/roadmaps/forex-trading',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [
        // Route API calls through proxy (useful for CORS issues)
        {
          source: '/api/v1/:path*',
          destination: '/api/:path*',
        },
      ],
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // INTERNATIONALIZATION (i18n)
  // ═══════════════════════════════════════════════════════════════
  
  i18n: {
    locales: ['en', 'es', 'fr', 'de', 'ja', 'zh'],
    defaultLocale: 'en',
  },

  // ═══════════════════════════════════════════════════════════════
  // ENVIRONMENT-SPECIFIC CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  
  env: {
    NEXT_PUBLIC_SITE_NAME: 'TradeMap',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },

  // ═══════════════════════════════════════════════════════════════
  // MONITORING & ANALYTICS
  // ═══════════════════════════════════════════════════════════════
  
  // Enable Web Vitals monitoring
  experimental: {
    webVitalsAttribution: ['CLS', 'FID', 'FCP', 'LCP', 'TTFB'],
  },

  // ═══════════════════════════════════════════════════════════════
  // DEVELOPMENT
  // ═══════════════════════════════════════════════════════════════
  
  reactStrictMode: true, // Catch common bugs in development

  // ═══════════════════════════════════════════════════════════════
  // WEBPACK
  // ═══════════════════════════════════════════════════════════════
  
  webpack: (config, { dev, isServer }) => {
    // Custom webpack optimizations
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: false,
            vendors: false,
            // Vendor chunk
            vendor: {
              filename: 'chunks/vendor.js',
              test: /node_modules/,
              priority: 10,
              reuseExistingChunk: true,
              name: 'vendor',
            },
            // Common chunk
            common: {
              minChunks: 2,
              priority: 5,
              reuseExistingChunk: true,
              name: 'common',
            },
          },
        },
      };
    }
    return config;
  },

  // ═══════════════════════════════════════════════════════════════
  // LOGGING
  // ═══════════════════════════════════════════════════════════════
  
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
