import type { NextConfig } from 'next';
import path from 'path';
import { REDIRECTS } from './lib/redirects';

const nextConfig: NextConfig = {
  basePath: process.env.BASE_PATH ?? '',
  async redirects() {
    return REDIRECTS.map((redirect) => ({ ...redirect, permanent: true }));
  },
  images: {
    unoptimized: true,
  },
  typedRoutes: true,
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
