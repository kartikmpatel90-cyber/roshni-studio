import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy load below-the-fold components for ultra-fast first contentful paint (FCP)
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const BeforeAfter = lazy(() => import('./components/BeforeAfter'));
const Blog = lazy(() => import('./components/Blog'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const FAQ = lazy(() => import('./components/FAQ'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingWhatsApp = lazy(() => import('./components/FloatingWhatsApp'));
const Booking = lazy(() => import('./components/Booking'));

function App() {
  const [darkMode, setDarkMode] = useState(true); // Default to premium dark mode
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Handle dark mode class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const openBookingModal = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
    setSelectedService('');
  };

  // Scroll reveal trigger
  useEffect(() => {
    const handleScrollReveal = () => {
      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScrollReveal);
    // Initial run
    setTimeout(handleScrollReveal, 200);

    return () => window.removeEventListener('scroll', handleScrollReveal);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode ? 'theme-bg-dark text-cream-50' : 'theme-bg-light text-maroon-900'
    }`}>
      {/* Sticky Glass Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        openBookingModal={() => openBookingModal('')}
      />

      {/* Hero Section */}
      <Hero
        darkMode={darkMode}
        openBookingModal={() => openBookingModal('')}
      />

      {/* Main Sections wrapped in premium Suspense boundary for seamless loading */}
      <Suspense fallback={
        <div className="py-32 flex flex-col justify-center items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-gold-500/10 border-t-gold-500 animate-spin"></div>
          <p className="font-serif text-xs tracking-widest text-gold-500 uppercase animate-pulse">Loading Luxury Experience...</p>
        </div>
      }>
        <div className="scroll-reveal">
          <About darkMode={darkMode} />
        </div>

        <div className="scroll-reveal">
          <Services
            darkMode={darkMode}
            openBookingModal={openBookingModal}
          />
        </div>

        <div className="scroll-reveal">
          <Portfolio darkMode={darkMode} />
        </div>

        <div className="scroll-reveal">
          <BeforeAfter darkMode={darkMode} />
        </div>

        <div className="scroll-reveal">
          <Blog darkMode={darkMode} />
        </div>

        <div className="scroll-reveal">
          <Testimonials darkMode={darkMode} />
        </div>

        <div className="scroll-reveal">
          <FAQ darkMode={darkMode} />
        </div>

        <div className="scroll-reveal">
          <Contact
            darkMode={darkMode}
            openBookingModal={() => openBookingModal('')}
          />
        </div>

        {/* Elegant Footer */}
        <Footer darkMode={darkMode} />

        {/* Floating Glowing WhatsApp CTA */}
        <FloatingWhatsApp />

        {/* Interactive Booking Popup Modal */}
        <Booking
          isOpen={isBookingOpen}
          onClose={closeBookingModal}
          selectedService={selectedService}
          darkMode={darkMode}
        />
      </Suspense>
    </div>
  );
}

export default App;
