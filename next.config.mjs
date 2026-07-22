/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // better-sqlite3 — нативный модуль: не бандлим его, грузим как обычный Node-модуль на сервере
  serverExternalPackages: ['better-sqlite3'],
};

export default nextConfig;
