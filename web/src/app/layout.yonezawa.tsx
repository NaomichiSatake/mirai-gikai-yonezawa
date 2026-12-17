import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site.config";
import { TextSizeScaleInitializer } from "@/lib/text-size/initializer";
import "./globals.css";

const publicUrl =
  process.env.NEXT_PUBLIC_WEB_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(publicUrl && { metadataBase: new URL(publicUrl) }),
  title: siteConfig.siteName,
  description: siteConfig.siteDescription,
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/yonezawa/snow-icon.png`, apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/yonezawa/snow-icon.png` },
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/yonezawa/manifest.webmanifest`,
  openGraph: {
    siteName: siteConfig.siteName,
    ...(publicUrl && {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/yonezawa/approach.jpg`,
          width: 1672,
          height: 941,
          alt: "上杉神社の石灯籠と米沢牛の水彩画風イラスト（原写真：掬茶、CC BY-SA 4.0）",
        },
      ],
    }),
  },
};

export const viewport: Viewport = { themeColor: "#fcf8f2" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="antialiased">
        <TextSizeScaleInitializer />
        {children}
      </body>
    </html>
  );
}
