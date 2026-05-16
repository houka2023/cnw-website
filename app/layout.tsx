import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "株式会社チャイナネットワーク | China Network Co., Ltd.",
  description:
    "1996年設立。優秀なITエンジニア集団と豊富な海外エンジニアリングリソースにより、システム開発・中国関係コンサルタント・翻訳業務を提供します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className={`${notoSansJP.className} antialiased`}>{children}</body>
    </html>
  );
}
