import type { Metadata } from "next";
import { Archivo, BIZ_UDPGothic } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MotionProvider } from "@/components/site/MotionProvider";

const biz = BIZ_UDPGothic({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-biz",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: {
    default: "株式会社チャイナネットワーク | 東京と杭州のシステム開発",
    template: "%s | 株式会社チャイナネットワーク",
  },
  description:
    "1996年設立。東京本社と杭州開発拠点がひとつのチームとして、通信・金融・行政の基幹システムを要件定義から保守まで担当します。",
  // Review build: keep out of search results until this version goes live
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${biz.variable} ${archivo.variable}`}>
      <body className="min-h-screen">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
