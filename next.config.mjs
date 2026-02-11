import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // output: 'export' retiré : incompatible avec le middleware next-intl (locale /fr, /en)
  trailingSlash: true,
  // instrumentation.ts est activé par défaut dans Next.js 16
}

export default withNextIntl(nextConfig);
