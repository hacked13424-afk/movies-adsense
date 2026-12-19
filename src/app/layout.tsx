import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteShell from "@/components/site/SiteShell";
import ToastHost from "@/components/Toast";

export const metadata: Metadata = {
  title: "CineVerse — Movies, Webseries, Anime, Cartoons & Dramas",
  description: "Discover trending movies, webseries, cartoons, anime and dramas from around the world.",
  icons: { icon: "/assets/icons/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteShell>{children}</SiteShell>
        <ToastHost />
      </body>
    </html>
  );
}
