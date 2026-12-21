import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import AudioReel from '@/components/AudioReel';
import AwardsBanner from '@/components/AwardsBanner';
import Portfolio from '@/components/Portfolio';
import AboutTheArchitect from '@/components/AboutTheArchitect';
import MusicServices from '@/components/MusicServices';
import StudioFAQ from '@/components/StudioFAQ';
import Contact from '@/components/Contact';
import StructuredData from '@/components/StructuredData';
import { getHomeJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <>
      <StructuredData data={getHomeJsonLd()} />
      <main
        id="main-content"
        className="bg-[#030712] min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-black"
      >
        <Hero />
        <AudioReel />
        <AwardsBanner />
        <Portfolio />
        <AboutTheArchitect />
        <MusicServices />
        <StudioFAQ />
        <Contact />
      </main>
    </>
  );
}
