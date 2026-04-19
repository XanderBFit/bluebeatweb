import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "BLUE BEAT PRODUCTIONS | Tactical Visual Storytelling",
  description: "Elite photography and production for music festivals, world tours, and premium events. Translating raw energy into visual legacy.",
  openGraph: {
    title: "BLUE BEAT PRODUCTIONS",
    description: "Tactical Visual Storytelling for Music & Events",
    images: ["/images/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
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
