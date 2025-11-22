import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BStation - Platform Video Streaming",
  description: "Platform video streaming terbaik dengan konten premium, anime, gaming, dan lebih banyak lagi",
  keywords: ["BStation", "Video Streaming", "Anime", "Gaming", "Premium Content"],
  authors: [{ name: "BStation Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "BStation - Platform Video Streaming",
    description: "Platform video streaming terbaik dengan konten premium, anime, gaming, dan lebih banyak lagi",
    url: "https://bstation.com",
    siteName: "BStation",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BStation - Platform Video Streaming",
    description: "Platform video streaming terbaik dengan konten premium, anime, gaming, dan lebih banyak lagi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
