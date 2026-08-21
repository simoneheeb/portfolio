/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produces a fully static `out/` folder (plain HTML/CSS/JS) via
  // `npm run build` — no Node.js server required at runtime. Deploy the
  // `out/` folder to any static host: Vercel, Netlify, GitHub Pages,
  // Cloudflare Pages, S3, or a plain Nginx server.
  output: 'export',
  images: {
    // Static export can't use Next's on-demand image optimization
    // (it needs a server), so images are served as-is instead.
    unoptimized: true,
  },
};

module.exports = nextConfig;
