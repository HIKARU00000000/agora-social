import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Cormorant_Garamond, Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";
import { SiteNav } from "./_components/site-nav";
import { SiteFooter } from "./_components/site-footer";
import { RevealObserver } from "./_components/reveal-observer";

const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agora-social-nagoya.vercel.app"),
  title: "AGORA | 名古屋のリアルマッチング",
  description: "名古屋・大須の隠れ家カフェで開催する、友達作り × 昼飲み会。他人のQRを読み取って、話して、気が合えばアプリで繋がる。",
  openGraph: {
    title: "AGORA | 名古屋のリアルマッチング",
    description: "名古屋・大須の隠れ家カフェで開催する、友達作り × 昼飲み会。",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF7EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${notoJp.variable} ${cormorant.variable} ${zenMaru.variable} antialiased`}>
      <body>
        <RevealObserver />
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
