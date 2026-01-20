import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Increase API route body size limit for image uploads
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default nextConfig;
