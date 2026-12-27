import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { EstimateForm } from "@/components/site/EstimateForm";
import { FloridaExpertise } from "@/components/site/FloridaExpertise";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Process } from "@/components/site/Process";
import { Projects } from "@/components/site/Projects";
import { Services } from "@/components/site/Services";
import { ServiceAreas } from "@/components/site/ServiceAreas";
import { Testimonials } from "@/components/site/Testimonials";
import { WhyUs } from "@/components/site/WhyUs";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-amber-500 focus:px-5 focus:py-2.5 focus:font-bold focus:text-navy"
      >
        Skip to services
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Projects />
        <FloridaExpertise />
        <Testimonials />
        <EstimateForm />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
