import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Hassaan Iqbal — Solo Developer",
  description: "Independent creative developer behind BUILDLY, turning ambitious ideas into expressive digital experiences.",
  openGraph: {
    title: "Hassaan Iqbal — Solo Developer",
    description: "One developer. Zero hand-offs. Full signal.",
    type: "website",
    images: [{ url: `${assetBasePath}/og.png`, width: 1200, height: 630, alt: "Hassaan Iqbal — Solo Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassaan Iqbal — Solo Developer",
    description: "One developer. Zero hand-offs. Full signal.",
    images: [`${assetBasePath}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
