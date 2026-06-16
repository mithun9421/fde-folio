import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import { Cursor } from "@/components/ui/Cursor";
import { NoiseTexture } from "@/components/ui/NoiseTexture";
import { meta } from "@/data/meta";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment-mono",
  display: "swap",
});

const fullName = `${meta.name.first} ${meta.name.last}`;

export const metadata: Metadata = {
  title: `${fullName} — Forward Deployed Engineer`,
  description:
    "I build software in the field. On-site, in production, with customers. Portfolio of a Forward Deployed Engineer.",
  keywords: ["Forward Deployed Engineer", "FDE", "Software Engineer", "Enterprise", "AI Systems"],
  authors: [{ name: fullName }],
  openGraph: {
    title: `${fullName} — FDE Portfolio`,
    description: "Engineering at the intersection of systems and customer reality.",
    siteName: fullName,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04060d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${fragmentMono.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#work"
          className="fixed left-4 top-4 z-[100] -translate-y-20 rounded bg-plasma px-4 py-2 font-mono text-xs text-void transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroller>{children}</SmoothScroller>
        <NoiseTexture />
        <Cursor />
      </body>
    </html>
  );
}
