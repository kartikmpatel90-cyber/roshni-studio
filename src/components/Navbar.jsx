import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ darkMode, setDarkMode, openBookingModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Tips & Blog', href: '#blog' },
    { name: 'Transformations', href: '#before-after' },
    { name: 'Contact', href: '#contact' },
  ];

  const marqueeItems = [
    { label: "Baby Shower Special", img: "/real_mehndi_baby_shower.jpg" },
    { label: "Sacred Bridal Rings", img: "/real_mehndi_wedding_rings.jpg" },
    { label: "Cradle & Sanskrit Slokas", img: "/real_mehndi_cradle_sloka.jpg" },
    { label: "Milestones & Footprints", img: "/real_mehndi_milestones.jpg" },
    { label: "Roshni's 3D Masterpiece", img: "/roshni_masterpiece.png" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex flex-col shadow-lg select-none">
      {/* Top Premium Scrolling Marquee Bar */}
      <div className={`w-full py-2.5 overflow-hidden relative border-b border-white/5 transition-colors duration-500 bg-maroon-950/95 backdrop-blur-md shadow-glow-rose`}>
        <div className="flex w-max animate-marquee no-scrollbar">
          {/* Double list for infinite loop */}
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-2.5 mx-8 shrink-0 cursor-pointer group"
            >
              {/* Circular image thumbnail with golden glow */}
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gold-500/40 group-hover:border-gold-500 group-hover:scale-110 transition-all duration-300 shadow-glow-gold bg-maroon-950/20">
                <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
              </div>
              <span className={`text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 transition-colors text-cream-100 group-hover:text-gold-400`}>
                <span>{item.label}</span>
                <span className="text-gold-500 animate-pulse-soft">✦</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Glass Navbar */}
      <nav
        className={`w-full transition-all duration-500 ${
          scrolled
            ? darkMode
              ? 'glass-dark py-3 shadow-lg border-b border-white/5'
              : 'glass-light py-3 shadow-md border-b border-roseGold/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-2 group focus:outline-none"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-roseGold-400 to-gold-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
                <div className={`relative p-2 rounded-full ${darkMode ? 'bg-maroon-900 text-gold-400' : 'bg-roseGold-50 text-roseGold-500'}`}>
                  <Sparkles className="w-5 h-5 animate-pulse-soft" />
                </div>
              </div>
              <span className={`font-serif text-2xl font-bold tracking-wide transition-colors ${darkMode ? 'text-cream-50 group-hover:text-gold-400' : 'text-maroon-500 group-hover:text-roseGold-600'}`}>
                Roshni<span className="text-gold-500 font-sans">.</span>
              </span>
            </motion.a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide relative py-1 transition-colors ${
                    darkMode ? 'text-cream-50/80 hover:text-gold-400' : 'text-maroon-500/80 hover:text-roseGold-600'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 hover:w-full"></span>
                </motion.a>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Theme Toggle */}
              <motion.button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full border transition-all ${
                  darkMode
                    ? 'border-white/10 hover:bg-white/5 text-gold-400'
                    : 'border-roseGold-200 hover:bg-roseGold-50 text-maroon-500'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.button>

              {/* Book Appointment CTA */}
              <motion.button
                onClick={openBookingModal}
                className="liquid-btn liquid-btn-primary flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </motion.button>
            </div>

            {/* Mobile Buttons */}
            <div className="flex items-center lg:hidden gap-3">
              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full border ${
                  darkMode ? 'border-white/10 text-gold-400' : 'border-roseGold-200 text-maroon-500'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-md ${
                  darkMode ? 'text-cream-50 hover:bg-white/5' : 'text-maroon-500 hover:bg-roseGold-50'
                }`}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="lg:hidden absolute top-20 left-0 w-full shadow-xl overflow-hidden border-b z-40"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`px-4 pt-3 pb-6 space-y-3 ${darkMode ? 'glass-dark' : 'glass-light'}`}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      darkMode ? 'text-cream-50 hover:bg-white/5 hover:text-gold-400' : 'text-maroon-500 hover:bg-roseGold-50 hover:text-roseGold-600'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-dashed border-roseGold/20">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      openBookingModal();
                    }}
                    className="w-full liquid-btn liquid-btn-primary flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
};

export default Navbar;
