import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import AiAgent from './components/AiAgent';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-navy-900 text-light-200 font-sans selection:bg-cyan-500 selection:text-navy-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CaseStudies />
        <Gallery />
        <Testimonials />
        <AiAgent />
      </main>
      <Contact />
    </div>
  );
}

export default App;