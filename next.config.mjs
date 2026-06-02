/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production";

const nextConfig = {
  reactStrictMode: true,

  webpack: (config, { dev }) => {
    if (dev) {
      config.devtool = "eval-source-map"; // enables eval safely
    }
    return config;
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `
              default-src 'self';
              script-src 'self' 'unsafe-eval' 'unsafe-inline';
              connect-src 'self' https://*.infura.io https://*.ethers.io https://*.alchemy.com https://*.walletconnect.org;
              style-src 'self' 'unsafe-inline';
              img-src 'self' data:;
              font-src 'self';
              frame-src *;
            `.replace(/\s{2,}/g, " ").trim(),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
