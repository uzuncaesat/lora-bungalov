import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Interior from "@/components/Interior";
import Location from "@/components/Location";
import Reserve from "@/components/Reserve";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <main id="top" className="relative">
      <Navbar />
      <Hero />
      <Intro />
      <Features />
      <Gallery />
      <Interior />
      <Location />
      <Reserve />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
