import type { NextConfig } from "next";

const LEGACY_CATEGORY_SLUGS = [
  "funny-animal-names",
  "cute-animal-names",
  "male-animal-names",
  "female-animal-names",
  "fantasy-animal-names",
  "baby-animal-names",
  "cool-animal-names",
  "unique-animal-names",
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: "/ads.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/terms-of-service",
        destination: "/terms/",
        permanent: true,
      },
      {
        source: "/terms-of-service/",
        destination: "/terms/",
        permanent: true,
      },
      {
        source: "/animal/:slug+/facts/",
        destination: "/animal/:slug*/",
        permanent: true,
      },
      {
        source: "/animal/:slug+/facts",
        destination: "/animal/:slug*/",
        permanent: true,
      },
      ...LEGACY_CATEGORY_SLUGS.flatMap((slug) => [
        {
          source: `/${slug}`,
          destination: "/animals/",
          permanent: true,
        },
        {
          source: `/${slug}/`,
          destination: "/animals/",
          permanent: true,
        },
      ]),
    ];
  },
};

export default nextConfig;
