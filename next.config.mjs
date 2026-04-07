/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
      {
        // Allow all HTTPS hostnames as fallback for live screenshots
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
