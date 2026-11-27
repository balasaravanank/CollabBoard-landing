import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

const SWITZER_URL = "https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap";
const SWITZER_LOADER = `(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='${SWITZER_URL}';document.head.appendChild(l);})();`;

export const metadata: Metadata = {
  title: "CollabBoard: one link makes a live board",
  description: "Draw and write together in real time. Peer to peer, no account, no server, works offline.",
  openGraph: { title: "CollabBoard: one link makes a live board", description: "No account. No server. Just a link. Try the live board on the page." },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Switzer from Fontshare, loaded without blocking first paint. Text shows in Inter (self-hosted by next/font) and swaps when Switzer arrives. */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: SWITZER_LOADER }} />
        <noscript><link rel="stylesheet" href={SWITZER_URL} /></noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
