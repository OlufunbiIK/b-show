import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oh Baby! · Boy or Girl? · Tolu & Seyi",
  description: "Tolu & Seyi are expecting. Join us on Saturday, 16 January 2027 to find out: boy or girl?",
  openGraph: {
    title: "Oh Baby! · Boy or Girl?",
    description: "Cast your guess, leave a note for baby, and pop the balloon.",
    images: [{ url: "/img/box.webp" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f2ea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:wght@400;500;700&family=Great+Vibes&display=swap"
        />
      </head>
      <body className="locked" suppressHydrationWarning>{children}</body>
    </html>
  );
}
