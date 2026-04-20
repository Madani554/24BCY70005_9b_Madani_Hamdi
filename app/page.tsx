import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import RainEffect from './components/RainEffect';
import MouseGlowEffect from './components/MouseGlowEffect';

export default function Home() {
  return (
    <>
      {/* Background Effects Layer (z-0) */}
      <RainEffect />
      
      {/* Main Content Layer (z-10 - above effects) */}
      <main className="relative z-10 w-full">
        {/* Mouse Glow Effect */}
        <MouseGlowEffect />

        {/* Header */}
        <Header />

        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <Features />

        {/* How It Works */}
        <HowItWorks />

        {/* Testimonials */}
        <Testimonials />

        {/* Pricing */}
        <Pricing />

        {/* FAQ */}
        <FAQ />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
