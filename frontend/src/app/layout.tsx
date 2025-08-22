import type { Metadata, Viewport } from "next";
import "./globals.css";
import { geistSans, geistMono } from "../fonts/fonts";

export const metadata: Metadata = {
  title: "Good Morning App",
  description: "A simple app to greet users and collect their information",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-r from-yellow-100 via-pink-100 to-blue-100`}
      >
        {children}
      </body>
    </html>
  );
}
