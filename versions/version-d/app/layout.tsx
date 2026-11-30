import type { Metadata } from "next";
import { Barlow_Condensed, Zen_Kaku_Gothic_New } from "next/font/google";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MotionProvider from "@/components/site/MotionProvider";
import { vision } from "@/lib/site";
import "./globals.css";

const zen = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-zen",
});

const barlow = Barlow_Condensed({
  weight: ["500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: {
    default: "株式会社チャイナネットワーク | 人を提供する会社から、価値を提供する会社へ。",
    template: "%s | 株式会社チャイナネットワーク",
  },
  description: `${vision.headline}${vision.body}1996年設立。東京本社と杭州開発拠点がひとつのチームとして、システムの設計・開発・保守を担当します。`,
  // Review build: keep out of search results until this version goes live
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${zen.variable} ${barlow.variable}`}>
      <body>
        <MotionProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
