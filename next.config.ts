import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used for the venue photographs: they arrive already compressed (via
    // WhatsApp, 585px wide), so re-encoding at the default 75 visibly softens them.
    qualities: [75, 90],
  },
};

export default nextConfig;
