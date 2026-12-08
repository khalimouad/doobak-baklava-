import { Navbar } from "@/components/Navbar";
import { HeroShowcase } from "@/components/HeroShowcase";
import { CraftAssemblySection } from "@/components/CraftAssemblySection";
import { CollectionSection } from "@/components/CollectionSection";
import { StorySection } from "@/components/StorySection";
import { InquirySection } from "@/components/InquirySection";
import { Footer } from "@/components/Footer";
import { OrderDrawer } from "@/components/OrderDrawer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroShowcase />
        <CraftAssemblySection />
        <CollectionSection />
        <StorySection />
        <InquirySection />
      </main>
      <Footer />
      <OrderDrawer />
    </>
  );
}
