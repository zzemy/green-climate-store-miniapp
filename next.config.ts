import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const tauriDevHost = process.env.TAURI_DEV_HOST;

// Enable static export for Tauri production builds.
// This makes `pnpm build` generate the `out/` directory that Tauri loads from `src-tauri/tauri.conf.json` (frontendDist: "../out").
const nextConfig: NextConfig = {
  output: "export",
  // Note: This feature is required to use the Next.js Image component in SSG mode.
  // See https://nextjs.org/docs/messages/export-image-api for different workarounds.
  images: {
    unoptimized: true,
  },
  // Only set assetPrefix for Tauri dev when a host is explicitly provided.
  // In normal browser dev, using a fixed :3000 prefix breaks CSS/JS whenever
  // Next.js picks another port like 3002/3003.
  assetPrefix: !isProd && tauriDevHost ? `http://${tauriDevHost}:3000` : undefined,
};

export default nextConfig;
