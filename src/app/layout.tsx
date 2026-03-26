import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import TopBar from "./components/TopBar";
import SlideNav from "./components/SlideNav";
import Footer from "./components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hidden Levers",
  description:
    "Math-driven analysis and economic commentary on the hidden logic of high-stakes deals.",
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
    // IMPORTANT: no `dark` class here; it can flip backgrounds
    <html lang="en" className="h-full">
      {/* Make the whole viewport white. We’ll style the header/footer black explicitly. */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-white text-neutral-900`}
      >
        {/* Top bar stays black */}
        <TopBar />
        <SlideNav />

        {/* Full-bleed white layer so there are no black gutters */}
        <main className="flex-1 w-full bg-white">
          {/* Your centered content container lives inside */}
          <div id="layout-container" className="mx-auto max-w-5xl pt-0 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>

        {/* Footer stays black */}
        <Footer />
      </body>
    </html>
  );
}
