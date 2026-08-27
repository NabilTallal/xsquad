// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
                port: '',
                pathname: '/**',
            },
            {
                hostname: 'res.cloudinary.com'
            }
        ],
        // Add device sizes for responsive images
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    turbopack: {
        root: process.cwd(),
    },
    // Enable React strict mode for better performance
    reactStrictMode: true,
    // Compress responses
    compress: true,
};

export default nextConfig;