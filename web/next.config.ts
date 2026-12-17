import type { NextConfig } from "next";

const sourceRepository = process.env.NEXT_PUBLIC_SOURCE_REPOSITORY;
if (process.env.VERCEL_ENV === "production" && !sourceRepository) {
  throw new Error("米沢市版の公開ソースリポジトリを NEXT_PUBLIC_SOURCE_REPOSITORY に設定してください。");
}

const nextConfig: NextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  // 米沢市β版は、議案閲覧に必要なルートだけを静的に配信する。
  pageExtensions: ["yonezawa.tsx"],
  output: "export",
  turbopack: { resolveExtensions: [".yonezawa.tsx", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".json"] },
  images: { unoptimized: true },
  typescript: { tsconfigPath: "tsconfig.yonezawa.json" },
};

export default nextConfig;
