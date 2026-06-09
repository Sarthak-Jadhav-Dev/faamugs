import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FAAMUGS — Mugs That Slap Hard",
  description:
    "High-quality ceramic mugs with bold, relatable prints. Gamer Edition for teen gamers & Custom Business orders. Level up your desk setup.",
  keywords: [
    "gaming mugs",
    "custom mugs",
    "gamer merchandise",
    "business custom mugs",
    "FAAMUGS",
    "cool mugs",
    "custom drinkware",
  ],
  openGraph: {
    title: "FAAMUGS — Mugs That Slap Hard",
    description:
      "Bold mugs for bold people. Gamer Edition & Custom Business orders.",
    type: "website",
    url: "https://faamugs.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAAMUGS — Mugs That Slap Hard",
    description: "Bold mugs for bold people. Gamer Edition & Custom Business orders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&family=Archivo:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
