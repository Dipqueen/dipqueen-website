import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import WatWeDoen from "@/components/home/WatWeDoen";
import Branches from "@/components/home/Branches";
import Proces from "@/components/home/Proces";
import Showroom from "@/components/home/Showroom";
import VoorWie from "@/components/home/VoorWie";
import OverDipQueen from "@/components/home/OverDipQueen";
import Offerte from "@/components/home/Offerte";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WatWeDoen />
        <Branches />
        <Proces />
        <Showroom />
        <VoorWie />
        <OverDipQueen />
        <Offerte />
      </main>
      <Footer />
    </>
  );
}
