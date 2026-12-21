import type { Metadata, Viewport } from "next";
import { Syne, Cormorant_Garamond, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import AmbientBlobs from "@/components/AmbientBlobs";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import StudioDock from "@/components/StudioDock";
import { AudioPlayerProvider } from "@/context/AudioPlayerContext";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#030712",
};

const GA_MEASUREMENT_ID = "G-VX4P7JR553";
const DEFAULT_TITLE = "Blue Beat Productions | Knoxville Mixing, Mastering & Photo";
const DEFAULT_DESCRIPTION =
  "Knoxville music production, $75 audio mastering (48h), live concert photography & ASCAP sync by Alexander Blue.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Blue Beat Productions",
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    types: {
      "text/markdown": `${SITE_URL}/llms.txt`,
    },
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
  authors: [{ name: "Alexander Blue", url: `${SITE_URL}/about` }],
  creator: "Alexander Blue",
  publisher: SITE_NAME,
  keywords: [
    "Knoxville music production studio",
    "Knoxville recording studio",
    "Knoxville mixing and mastering",
    "Knoxville concert photographer",
    "live music photography Knoxville",
    "audio mastering $75",
    "Alexander Blue",
    "Blue Beat Productions",
    "Blank News Knoxville's Finest 2026",
    "ASCAP sync music composer",
    "Knoxville audio engineer",
    "for-hire session musicians",
    "FAA Part 107 drone Knoxville",
    "Simmer Down Central",
  ],
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Blue Beat Productions — Knoxville Music Production, Mastering & Concert Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "is-agentic-site-type": "business",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${cormorant.variable} ${outfit.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`,
          }}
        />
      </head>
      <body className="bg-[#030712] text-slate-100" suppressHydrationWarning>
        <a href="#main-content" className="bb-skip-link">
          Skip to main content
        </a>
        <AudioPlayerProvider>
          <SmoothScroll>
            <AmbientBlobs />
            <CustomCursor />
            <Navbar />
            {children}
            <StudioDock />
          </SmoothScroll>
        </AudioPlayerProvider>
      </body>
    </html>
  );
}
