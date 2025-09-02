import React from 'react';
import Header from './component/Header';
import Hero from './component/Hero';
import Services from './component/Services';
import About from './component/About';
import Testimonials from './component/Testimonials';
import Contact from './component/Contact';
import Footer from './component/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;