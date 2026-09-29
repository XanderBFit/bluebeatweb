import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AwardsBanner from "@/components/AwardsBanner";
import AboutTheArchitect from "@/components/AboutTheArchitect";
import AudioReel from "@/components/AudioReel";
import SignatureMoment from "@/components/SignatureMoment";
import Experience from "@/components/Experience";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#030712] min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-black">
      <Navbar />
      <Hero />
      <AwardsBanner />
      <AboutTheArchitect />
      <AudioReel />
      <SignatureMoment />
      <Experience />
      <Portfolio />
      <Contact />
    </main>
  );
}
