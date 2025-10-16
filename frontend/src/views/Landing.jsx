import Nav from "../components/landing/Nav.jsx";
import Hero from "../components/landing/Hero.jsx";
import Features from "../components/landing/Features.jsx";
import HowItWorks from "../components/landing/HowItWorks.jsx";
import Stats from "../components/landing/Stats.jsx";
import Testimonials from "../components/landing/Testimonials.jsx";
import CTA from "../components/landing/CTA.jsx";
import Footer from "../components/landing/Footer.jsx";

function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-900 dark:from-neutral-950 dark:to-neutral-900 dark:text-neutral-100">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Nav />
        <Hero />
        <Features />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default Landing;


