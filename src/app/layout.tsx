import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hidden Levers",
  description: "Math-driven analysis and economic commentary on the hidden logic of high-stakes deals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="w-full border-b">
          <nav className="mx-auto max-w-3xl flex items-center gap-6 p-4">
            <Link href="/" className="font-semibold">Hidden Levers</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
          
          </nav>
        </header>
        <main className="mx-auto max-w-3xl p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
