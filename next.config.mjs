import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const basePath =
  rawBasePath && rawBasePath !== '/' ? `/${rawBasePath.replace(/^\/+|\/+$/g, '')}` : '';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default withMDX(config);
