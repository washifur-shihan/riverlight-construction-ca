import About from "@/components/About";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Luxury from "@/components/Luxury";
import Projects from "@/components/Projects";
import Renovations from "@/components/Renovations";
import Services from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Luxury />
        <Renovations />
        <Projects />
        <About />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
