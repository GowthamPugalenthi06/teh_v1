import TopBar from "@/components/site/TopBar";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import FeatureCarousel from "@/components/site/FeatureCarousel";
import HowItWorks from "@/components/site/HowItWorks";
import Services from "@/components/site/Services";
import Shop from "@/components/site/Shop";
import Branches from "@/components/site/Branches";
import About from "@/components/site/About";
import Testimonials from "@/components/site/Testimonials";
import FAQ from "@/components/site/FAQ";
import ContactCTA from "@/components/site/ContactCTA";
import Footer from "@/components/site/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Navbar />
      <Hero />
      <FeatureCarousel />
      <HowItWorks />
      <Services />
      <Shop />
      <Branches />
      <About />
      <Testimonials />
      <FAQ />
      <ContactCTA />
      <Footer />
    </main>
  );
};

export default Index;
