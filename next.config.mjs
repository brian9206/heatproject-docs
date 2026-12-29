import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const basePath =
  rawBasePath && rawBasePath !== '/' ? `/${rawBasePath.replace(/^\/+|\/+$/g, '')}` : '';

const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  experimental: {
    globalNotFound: true,
  },
  ...(allowedDevOrigins.length > 0 && { allowedDevOrigins }),
};

export default withMDX(config);
