import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Industries from './components/Industries';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative flex w-full flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <Header />
      <main className="flex flex-col items-center">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <Hero />
          <Features />
          <Industries />
          <HowItWorks />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTA />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;