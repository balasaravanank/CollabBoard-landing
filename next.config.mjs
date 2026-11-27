/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Yjs providers + Excalidraw dislike double-mounted effects in dev
  transpilePackages: ["y-excalidraw"],
};
export default nextConfig;
