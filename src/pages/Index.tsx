import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Traits from "@/components/Traits";
import Roadmap from "@/components/Roadmap";
import Gallery from "@/components/Gallery";
import Community from "@/components/Community";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Traits />
        <Roadmap />
        <Gallery />
        <Community />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
