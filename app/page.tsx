import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import WatWeDoen from "@/components/home/WatWeDoen";
import Proces from "@/components/home/Proces";
import Showroom from "@/components/home/Showroom";
import VoorWie from "@/components/home/VoorWie";
import Offerte from "@/components/home/Offerte";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WatWeDoen />
        <Proces />
        <Showroom />
        <VoorWie />
        <Offerte />
      </main>
      <Footer />
    </>
  );
}
