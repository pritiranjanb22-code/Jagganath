import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    default: "Studio | Professional Photography & Videography",
    template: "%s | Studio",
  },
  description: "Professional photography and videography studio. Book sessions, browse portfolio, shop prints & presets.",
  keywords: ["photography", "videography", "studio", "booking", "portfolio", "prints", "presets", "courses"],
  authors: [{ name: "Studio" }],
  creator: "Studio",
  publisher: "Studio",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Studio",
    title: "Studio | Professional Photography & Videography",
    description: "Professional photography and videography studio. Book sessions, browse portfolio, shop prints & presets.",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Studio Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio | Professional Photography & Videography",
    description: "Professional photography and videography studio.",
    images: ["/og-default.jpg"],
    creator: "@studio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// Font CSS variables for system fonts
const fontCSSVars: React.CSSProperties = {
  '--font-inter': "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  '--font-playfair': "Georgia, Cambria, 'Times New Roman', Times, serif",
  '--font-jetbrains': "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
} as React.CSSProperties;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={fontCSSVars} className="min-h-screen" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://api.stripe.com" />
        <link rel="dns-prefetch" href="https://uploads.uploadthing.com" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}