import type { Metadata } from "next";
import { IBM_Plex_Sans_JP } from "next/font/google";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MotionProvider from "@/components/site/MotionProvider";
import "./globals.css";

const plexJp = IBM_Plex_Sans_JP({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-jp",
});

export const metadata: Metadata = {
  title: {
    default: "株式会社チャイナネットワーク | 通信・金融・行政のシステム開発",
    template: "%s | 株式会社チャイナネットワーク",
  },
  description:
    "1996年設立。東京本社と杭州開発拠点がひとつのチームとして、通信・金融・行政の基幹システムを要件定義から保守まで担当します。",
  // Review build: keep out of search results until this version goes live
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={plexJp.variable}>
      <body>
        <MotionProvider>
          <div className="guides flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
