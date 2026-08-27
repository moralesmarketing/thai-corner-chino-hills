import Hero from "@/components/Hero";
import OurKitchen from "@/components/OurKitchen";
import DrinksSection from "@/components/DrinksSection";
import FanFavorites from "@/components/FanFavorites";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import LocationSection from "@/components/LocationSection";
import FAQAccordion from "@/components/FAQAccordion";

export default function Home() {
  return (
    <>
      <Hero />
      <OurKitchen />
      <DrinksSection />
      <FanFavorites />
      <Story />
      <Testimonials />
      <LocationSection />
      <FAQAccordion />
    </>
  );
}
