import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://koutilya.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Koutilya Yenumula — Data & AI Engineer",
    template: "%s · Koutilya Yenumula",
  },
  description:
    "Koutilya Yenumula architects real-time data platforms that turn event streams into decisions — at scale, with sub-second latency.",
  keywords: [
    "Data Engineer",
    "AI Engineer",
    "Real-time data",
    "Apache Kafka",
    "Apache Flink",
    "Apache Iceberg",
    "Streaming",
    "Lakehouse",
  ],
  authors: [{ name: "Koutilya Yenumula" }],
  openGraph: {
    title: "Koutilya Yenumula — Data & AI Engineer",
    description:
      "Real-time data platforms that turn event streams into decisions — at scale, with sub-second latency.",
    url: SITE_URL,
    siteName: "Koutilya Yenumula",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Koutilya Yenumula — Data & AI Engineer",
    description:
      "Real-time data platforms that turn event streams into decisions — at scale, with sub-second latency.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="bg-glow" aria-hidden />
        <div className="bg-grid" aria-hidden />
        <div className="bg-noise" aria-hidden />
        {children}
      </body>
    </html>
  );
}
