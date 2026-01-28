import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Novera Agency | Premium White Label Digital Services",
  description:
    "The invisible force behind agencies worldwide. Premium websites, social media mastery, and cinematic video editing — all delivered under your brand.",
  keywords: [
    "white label agency",
    "web development",
    "social media management",
    "video editing",
    "digital agency partner",
  ],
  openGraph: {
    title: "Novera Agency | Premium White Label Digital Services",
    description:
      "The invisible force behind agencies worldwide. Scale your agency without limits.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Novera Agency | Premium White Label Digital Services",
    description:
      "The invisible force behind agencies worldwide. Scale your agency without limits.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {/* Noise Overlay */}
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
