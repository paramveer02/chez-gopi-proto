
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import FeaturedMenu from './components/FeaturedMenu';
import CategoryShowcase from './components/CategoryShowcase';
import VisualStory from './components/VisualStory';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-brand-cream selection:bg-brand-black selection:text-brand-red font-sans">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <OurStory />
        <FeaturedMenu />
        <CategoryShowcase />
        <VisualStory />
        <Testimonials />
        <Location />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
