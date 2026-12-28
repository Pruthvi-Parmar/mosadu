import type { NextConfig } from "next";

const config: NextConfig = {
  // Lets phones on the same Wi-Fi load dev assets (iPhone testing).
  allowedDevOrigins: ["192.168.0.104", "*.local"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1290],
    imageSizes: [96, 160, 256, 384],
  },
  async headers() {
    return [
      {
        source: "/:path(art|audio|video)/:file*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default config;
