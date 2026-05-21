import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';
import ThreeCanvas from './ThreeCanvas';

const Hero = ({ darkMode, openBookingModal }) => {
  const showcaseImages = [
    {
      img: "/roshni_masterpiece.png",
      title: "Roshni's Masterpiece",
      desc: "Timeless Bridal Makeup & Custom Henna"
    },
    {
      img: "/real_mehndi_baby_shower.jpg",
      title: "Baby Shower Special",
      desc: "Delicate Floral Meshwork & Customized Script"
    },
    {
      img: "/real_mehndi_wedding_rings.jpg",
      title: "Sacred Bridal Rings",
      desc: "Pure Gold Vows & Handcrafted Intricate Mesh"
    },
    {
      img: "/real_mehndi_cradle_sloka.jpg",
      title: "Cradle & Sanskrit Slokas",
      desc: "Baby Sleeping in Cradle & Sanskrit Blessings"
    },
    {
      img: "/real_mehndi_milestones.jpg",
      title: "Milestones & Footprints",
      desc: "Custom Forearm Milestones & Baby Footprints"
    }
  ];

  const [currentShowcaseIdx, setCurrentShowcaseIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentShowcaseIdx((prev) => (prev + 1) % showcaseImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Container animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Item fade-in animations
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* 3D Particle Canvas Background */}
      <ThreeCanvas darkMode={darkMode} />

      {/* Floating 3D-Styled Glassmorphic Elements */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Lipstick */}
        <motion.div
          className={`absolute top-[20%] left-[8%] p-3 rounded-2xl border ${darkMode ? 'bg-maroon-950/40 border-white/5 shadow-glow-rose' : 'bg-white/40 border-roseGold-200/40 shadow-md'} backdrop-blur-md hidden md:block`}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.15, rotate: 15 }}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
        >
          <svg width="40" height="40" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="22" width="10" height="16" rx="2" fill={darkMode ? '#D4AF37' : '#B76E79'} />
            <path d="M18 10C18 8 20 6 22 6C24 6 24 8 24 10V22H18V10Z" fill="#EB4272" />
            <rect x="14" y="34" width="14" height="4" rx="1" fill={darkMode ? '#FFD1DC' : '#4A0E17'} />
          </svg>
          <span className="text-[10px] block text-center font-semibold mt-1 tracking-wider uppercase opacity-80">Lips</span>
        </motion.div>

        {/* Mehndi Cone */}
        <motion.div
          className={`absolute bottom-[25%] left-[12%] p-3 rounded-2xl border ${darkMode ? 'bg-maroon-950/40 border-white/5 shadow-glow-gold' : 'bg-white/40 border-roseGold-200/40 shadow-md'} backdrop-blur-md hidden lg:block`}
          animate={{
            y: [0, 15, 0],
            rotate: [5, -5, 5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          whileHover={{ scale: 1.15, rotate: -15 }}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
        >
          <svg width="40" height="40" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 34L26 12L30 16L12 38H8V34Z" fill={darkMode ? '#F3E5AB' : '#B76E79'} />
            <path d="M30 16L32 10C33 8 36 6 38 8C40 10 38 13 36 14L30 16Z" fill="#D4AF37" />
            <circle cx="8" cy="38" r="2" fill="#4A0E17" />
          </svg>
          <span className="text-[10px] block text-center font-semibold mt-1 tracking-wider uppercase opacity-80">Mehndi</span>
        </motion.div>

        {/* Hand Mirror */}
        <motion.div
          className={`absolute top-[18%] right-[10%] p-3 rounded-2xl border ${darkMode ? 'bg-maroon-950/40 border-white/5 shadow-glow-gold' : 'bg-white/40 border-roseGold-200/40 shadow-md'} backdrop-blur-md hidden md:block`}
          animate={{
            y: [0, -20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          whileHover={{ scale: 1.15, rotate: -20 }}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
        >
          <svg width="40" height="40" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="21" cy="17" r="10" stroke={darkMode ? '#D4AF37' : '#B76E79'} strokeWidth="3" />
            <circle cx="21" cy="17" r="8.5" fill="#C8E2F2" fillOpacity="0.4" />
            <path d="M21 27V36" stroke={darkMode ? '#D4AF37' : '#B76E79'} strokeWidth="3" strokeLinecap="round" />
            <path d="M17 36H25" stroke={darkMode ? '#D4AF37' : '#B76E79'} strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="text-[10px] block text-center font-semibold mt-1 tracking-wider uppercase opacity-80">Mirror</span>
        </motion.div>

        {/* Lotus Flower */}
        <motion.div
          className={`absolute bottom-[20%] right-[12%] p-3 rounded-2xl border ${darkMode ? 'bg-maroon-950/40 border-white/5 shadow-glow-rose' : 'bg-white/40 border-roseGold-200/40 shadow-md'} backdrop-blur-md hidden lg:block`}
          animate={{
            y: [0, 18, 0],
            rotate: [-5, 8, -5],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.5,
          }}
          whileHover={{ scale: 1.15, rotate: 12 }}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
        >
          <svg width="40" height="40" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 8C19 14 14 18 14 22C14 26 17 28 21 28C25 28 28 26 28 22C28 18 23 14 21 8Z" fill="#EB4272" fillOpacity="0.8" />
            <path d="M21 13C17 17 11 20 11 23C11 26 13 28 17 28C21 28 22 26 22 23C22 20 25 17 21 13Z" fill="#FFA3B8" fillOpacity="0.8" />
            <path d="M21 13C25 17 31 20 31 23C31 26 29 28 25 28C21 28 20 26 20 23C20 20 17 17 21 13Z" fill="#FFA3B8" fillOpacity="0.8" />
            <circle cx="21" cy="27" r="3" fill="#D4AF37" />
          </svg>
          <span className="text-[10px] block text-center font-semibold mt-1 tracking-wider uppercase opacity-80">Bloom</span>
        </motion.div>

        {/* Makeup Brush */}
        <motion.div
          className={`absolute top-[48%] right-[5%] p-3 rounded-2xl border ${darkMode ? 'bg-maroon-950/40 border-white/5 shadow-glow-rose' : 'bg-white/40 border-roseGold-200/40 shadow-md'} backdrop-blur-md hidden xl:block`}
          animate={{
            y: [0, -12, 0],
            rotate: [12, -8, 12],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8,
          }}
          whileHover={{ scale: 1.15, rotate: 25 }}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
        >
          <svg width="40" height="40" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="19" y="16" width="4" height="20" rx="1" fill="#4A0E17" />
            <rect x="18" y="11" width="6" height="5" fill="#D4AF37" />
            <path d="M16 11C16 6 19 4 21 4C23 4 26 6 26 11H16Z" fill="#B76E79" />
          </svg>
          <span className="text-[10px] block text-center font-semibold mt-1 tracking-wider uppercase opacity-80">Glow</span>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-10 pb-16 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copywriting & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start justify-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center lg:items-start"
            >
              {/* Subtitle Badge */}
              <motion.div
                variants={itemVariants}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 ${
                  darkMode
                    ? 'bg-maroon-950/80 border-gold-500/30 text-gold-400'
                    : 'bg-roseGold-50 border-roseGold-200 text-roseGold-600'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Certified Bridal &amp; Mehndi Specialist</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                variants={itemVariants}
                className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight mb-6 leading-[1.15]"
              >
                Roshni Beauty <br />
                <span className="text-gradient-gold font-serif font-extrabold">&amp; Mehndi Studio</span>
              </motion.h1>

              {/* Subheading / Description */}
              <motion.p
                variants={itemVariants}
                className={`text-sm sm:text-base md:text-lg font-light mb-8 leading-relaxed max-w-xl ${
                  darkMode ? 'text-cream-200/90' : 'text-maroon-950/75'
                }`}
              >
                Elevate your natural elegance with expert high-definition bridal makeovers, exquisite customized mehndi designs, and luxurious organic skincare therapies tailored for your most precious moments.
              </motion.p>

              {/* Founder Endorsement Signature */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-3.5 mb-10 pl-1 border-l-2 border-gold-500/40"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gold-500/60 overflow-hidden shadow-lg shadow-gold-500/10 relative group">
                  <img 
                    src="/roshni_profile_real.jpg" 
                    alt="Roshni" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gradient-gold">Roshni</h4>
                  <p className={`text-[10px] tracking-wide font-medium ${darkMode ? 'text-cream-200/60' : 'text-maroon-500/60'}`}>
                    FOUNDER &amp; LEADING BRIDAL ARTIST
                  </p>
                </div>
              </motion.div>

              {/* Call-to-actions */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              >
                <motion.button
                  onClick={openBookingModal}
                  className="w-full sm:w-auto liquid-btn liquid-btn-primary flex items-center justify-center gap-2 text-xs uppercase"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </motion.button>

                <motion.a
                  href="#portfolio"
                  className="w-full sm:w-auto liquid-btn liquid-btn-secondary flex items-center justify-center gap-2 text-xs uppercase"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>View Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: High-End Big Screen Masterpiece Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              className="relative w-full max-w-[420px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-[2.5rem] p-3 premium-border shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 60 }}
              whileHover={{ 
                rotateY: 8, 
                rotateX: -4, 
                scale: 1.02,
                boxShadow: "0 25px 60px -10px rgba(212, 175, 55, 0.25)"
              }}
              style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
            >
              <div className={`w-full h-full rounded-[2rem] overflow-hidden relative shadow-inner ${darkMode ? 'bg-maroon-900/40' : 'bg-roseGold-50'}`}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentShowcaseIdx}
                    src={showcaseImages[currentShowcaseIdx].img}
                    alt={showcaseImages[currentShowcaseIdx].title}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </AnimatePresence>
                {/* Overlay Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-maroon-950/20 via-transparent to-white/15 pointer-events-none z-10" />
                
                {/* Premium floating overlay details card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-light dark:glass-dark border border-white/10 flex items-center gap-3 shadow-lg z-20">
                  <div className="p-2.5 rounded-xl bg-gold-500 text-maroon-950 shadow-md">
                    <Sparkles className="w-4 h-4 animate-pulse-soft" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-gradient-gold truncate">
                      {showcaseImages[currentShowcaseIdx].title}
                    </h4>
                    <p className={`text-[9px] font-medium truncate ${darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'}`}>
                      {showcaseImages[currentShowcaseIdx].desc}
                    </p>
                  </div>
                </div>

                {/* Micro dots indicator top right */}
                <div className="absolute top-4 right-4 flex gap-1.5 z-20 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/10">
                  {showcaseImages.map((_, idx) => (
                    <button
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        currentShowcaseIdx === idx ? 'bg-gold-500 scale-125 shadow-glow-gold' : 'bg-white/45 hover:bg-white/80'
                      }`}
                      onClick={() => setCurrentShowcaseIdx(idx)}
                      title={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${
            darkMode ? 'border-cream-50/30' : 'border-maroon-900/30'
          }`}
        >
          <div className={`w-1.5 h-1.5 rounded-full ${darkMode ? 'bg-gold-500' : 'bg-roseGold-500'}`}></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
