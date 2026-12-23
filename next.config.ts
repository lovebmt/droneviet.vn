import type { NextConfig } from "next";

const LEGACY_REDIRECTS: Array<[string, string]> = [
  ["/san-pham/:slug", "/cua-hang/:slug"],
  ["/san-pham", "/cua-hang"],
  ["/cua-hang/danh-muc/:topic", "/cua-hang"],
  ["/giai-phap", "/giao-duc/tieu-hoc"],
  ["/dich-vu", "/giao-duc/tieu-hoc"],
  ["/giao-trinh", "/giao-duc/tieu-hoc"],
  ["/khoa-hoc", "/dao-tao/chung-chi"],
  ["/khoa-hoc/:slug", "/dao-tao/chung-chi"],
  // v2 pages removed by the owner: the education overview and the course list.
  ["/giao-duc", "/giao-duc/tieu-hoc"],
  ["/dao-tao", "/dao-tao/chung-chi"],
  ["/tin-tuc", "/r-d"],
  ["/tin-tuc/:slug", "/r-d/:slug"],
  ["/theo-doi-don", "/tai-khoan/don-hang"],
  // v1 URLs Search Console still reports as 404 (Dec 2026).
  ["/dao-tao-chung-chi/dao-tao-an-toan-bay", "/bay-an-toan"],
  ["/dao-tao-chung-chi/:slug", "/dao-tao/chung-chi"],
  ["/dao-tao-chung-chi", "/dao-tao/chung-chi"],
  ["/drone-giao-duc/cap-1", "/giao-duc/tieu-hoc"],
  ["/drone-giao-duc/cap-2", "/giao-duc/thcs"],
  ["/drone-giao-duc/cap-3", "/giao-duc/thpt"],
  ["/drone-giao-duc/:slug", "/giao-duc/tieu-hoc"],
  ["/drone-giao-duc", "/giao-duc/tieu-hoc"],
  ["/en/curriculum", "/en/education"],
  ["/en/products/:slug", "/cua-hang/:slug"],
];

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    // Media uploaded through the API (R2), production and local development.
    // Next 16 refuses to optimise images from private IPs; the local API is on localhost.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      { protocol: "https", hostname: "api.droneviet.vn", pathname: "/media/**" },
      { protocol: "http", hostname: "localhost", port: "4000", pathname: "/media/**" },
    ],
  },
  async redirects() {
    return [
      // Apex droneviet.vn: everything but the homepage goes to www. The homepage stays so
      // Zalo's domain verifier (which does not follow redirects) can read its meta tag.
      {
        source: "/:path+",
        has: [{ type: "host", value: "droneviet.vn" }],
        destination: "https://www.droneviet.vn/:path+",
        permanent: true,
      },
      // v1 URLs → v2 (spec §6), so links Google already indexed keep working.
      ...LEGACY_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
