/** @type {import('next').NextConfig} */
const nextConfig = {
	// React strict mode helps find potential problems in an application
	// reactStrictMode: true,

	// Use SWC-based minifier instead of Terser
	// swcMinify: true,

	// Build output settings: 'standalone' is useful for containerized deployments
	// output: 'standalone',

	// Customize the dist directory
	// distDir: 'build',

	// Image optimization domains and formats
	// images: {
	//   domains: ['images.example.com'],
	//   formats: ['image/avif', 'image/webp'],
	// },

	// Internationalization
	// i18n: {
	//   locales: ['en', 'es'],
	//   defaultLocale: 'en',
	//   localeDetection: true,
	// },

	// Example of redirects and rewrites (uncomment and adjust as needed)
	// async redirects() {
	//   return [
	//     { source: '/old-path', destination: '/new-path', permanent: true },
	//   ];
	// },

	// async rewrites() {
	//   return [
	//     { source: '/api/:path*', destination: 'https://api.example.com/:path*' },
	//   ];
	// },

	// Add custom HTTP headers (CSP, caching, etc.)
	// async headers() {
	//   return [
	//     {
	//       source: '/(.*)',
	//       headers: [
	//         { key: 'X-Frame-Options', value: 'DENY' },
	//       ],
	//     },
	//   ];
	// },

	// Adjust webpack if you need custom loaders, aliases or polyfills
	// webpack: (config, { isServer, dev }) => {
	//   // Example: add alias
	//   // config.resolve.alias['@components'] = path.resolve(__dirname, 'components/')
	//   return config;
	// },

	// Experimental and future flags (use with caution)
	// experimental: {
	//   appDir: true,
	//   serverActions: true,
	// },

	// ESlint / TypeScript build options
	// eslint: { ignoreDuringBuilds: true },
	// typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
