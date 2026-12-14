import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

const title = "ちどり書店｜島根県松江市の本屋さん";
const description =
  "島根県松江市春日町の本屋「ちどり書店」。文芸・ビジネス・児童書・学習参考書・コミック・雑誌・郷土の本まで。本のお取り寄せ、雑誌の定期購読・配達、学校・法人への納品も承ります。";

export const metadata: Metadata = {
  // 公開後、独自ドメインを使う場合はここを書き換えてください
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "ちどり書店",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/images/ogp.png", width: 1200, height: 630, alt: "ちどり書店" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/ogp.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={noto.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
