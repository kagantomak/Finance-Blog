import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import "./globals.css";

import TopBar from "./components/TopBar";
import SlideNav from "./components/SlideNav";
import LayoutFooter from "./components/LayoutFooter";
import LayoutShell from "./components/LayoutShell";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const bebasNeue = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Builder's Guide",
  description: "Math-driven analysis and economic commentary on the hidden logic of high-stakes deals.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} antialiased min-h-screen flex flex-col bg-white text-neutral-900`}>
        <LayoutShell />
        <main className="flex-1 w-full">
          {children}
        </main>
        <LayoutFooter />
      </body>
    </html>
  );
}