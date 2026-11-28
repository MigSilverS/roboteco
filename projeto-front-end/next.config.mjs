/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async rewrites() {
    const backend = (process.env.ROBOTECO_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

    return [
      { source: "/api/roboteco/csrf-cookie", destination: `${backend}/sanctum/csrf-cookie` },
      { source: "/api/roboteco/:caminho*", destination: `${backend}/api/:caminho*` }
    ];
  },
};

export default nextConfig;
