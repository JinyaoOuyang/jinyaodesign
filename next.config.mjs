import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const nextConfig = {
    outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
    pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
    experimental: { caseSensitiveRoutes: true },
    // Dev: polling avoids "EMFILE: too many open files" on some macOS setups where native watchers fail.
    webpack: (config, { dev }) => {
        if (dev) {
            config.watchOptions = {
                poll: 1000,
                aggregateTimeout: 300,
            }
        }
        return config
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [{
            protocol: 'https',
            hostname: 'cdn-images-1.medium.com',
        }, ],
    },
    async redirects() {
        return [{ source: '/work/luna', destination: '/work/Luna', permanent: true }]
    },
    // Serves the standalone Antioch client concept verbatim from public/.
    // Next.js does not resolve directory index files in public/, so /antioch
    // is rewritten to the static file rather than nested as antioch/index.html.
    async rewrites() {
        return [{
            source: '/antioch',
            destination: '/antioch.html',
        }, ]
    },
}

export default nextConfig
