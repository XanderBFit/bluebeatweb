import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://bluebeatproductions.com"),
  title: "Blue Beat Productions | Alex Hamrick // Sound, Sight & Systems | Knoxville TN",
  description: "Official studio of Alex Hamrick (Alexander Blue). Fusing 30+ years of classical piano, ASCAP sync scoring, FAA Part 107 drone cinematography, and Knoxville's Finest #1 Best DJ & Podcast.",
  keywords: [
    "Alex Hamrick",
    "Alexander Blue",
    "Blue Beat Productions",
    "DJ Blue",
    "Knoxville music producer",
    "Blank News Knoxville's Finest 2026",
    "sync music composer",
    "Knoxville audio engineer",
    "music licensing",
    "commercial drone cinematography Knoxville",
    "Scruffy City Skies",
    "Simmer Down Central",
    "WUTK 90.3 FM",
    "WOZO 103.9 FM",
    "Sync Pilot"
  ],
  openGraph: {
    title: "Blue Beat Productions | Alex Hamrick // Sound, Sight & Systems",
    description: "Voted #1 Best DJ & #1 Best Podcast in Blank News Knoxville's Finest 2026. Custom sync scoring, FAA drone cinematography, and tour photography.",
    url: "https://bluebeatproductions.com",
    siteName: "Blue Beat Productions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Beat Productions | Alex Hamrick // Sound, Sight & Systems",
    description: "Voted #1 Best DJ & #1 Best Podcast in Blank News Knoxville's Finest 2026. Custom sync scoring, FAA drone cinematography, and tour photography.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <SmoothScroll>
          <CustomCursor />
          <div id="page-content">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
