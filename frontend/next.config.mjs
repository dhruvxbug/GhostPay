/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
        if (!isServer) {
            config.resolve.fallback = {
                fs: false,
                path: false,
                os: false,
                crypto: false, // Arcium might likely use node crypto
            };
        }
        return config;
    },
};

export default nextConfig;
