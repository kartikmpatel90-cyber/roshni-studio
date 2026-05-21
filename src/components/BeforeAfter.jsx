import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, ArrowLeftRight, Sparkles } from 'lucide-react';

const BeforeAfter = ({ darkMode }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    const handleWindowMouseMove = (e) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handleWindowTouchMove = (e) => {
      if (!isDragging) return;
      if (e.touches && e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    };
    
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('mousemove', handleWindowMouseMove);
      window.addEventListener('touchmove', handleWindowTouchMove, { passive: true });
    }
    
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('touchmove', handleWindowTouchMove);
    };
  }, [isDragging]);

  const transformations = [
    {
      title: 'Bridal Makeover',
      desc: 'Heavy luxury HD glow makeup transformation featuring structural hair contouring.',
      before: '/before_makeup.jpg',
      after: '/royal_bridal_makeup.jpg'
    }
  ];

  return (
    <section id="before-after" className="py-24 relative overflow-hidden">
      {/* Background glow grids */}
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-roseGold-300/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gold-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
            TRANSFORMATION SHOWCASE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Flawless <span className="text-gradient-gold font-serif italic">Before &amp; After</span> Magic
          </h2>
          <p className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}>
            Experience the stunning, natural-looking aesthetic shifts. Drag the glowing interactive slider below to reveal the exquisite cosmetic and hair styling transformations.
          </p>
        </div>

        {/* Interactive Wipe Slider */}
        <div className="flex flex-col items-center justify-center">
          <motion.div
            className={`relative max-w-3xl w-full aspect-[16/10] sm:aspect-[16/9] rounded-[2.5rem] border overflow-hidden p-2 premium-border shadow-2xl ${
              darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/60 border-roseGold-100'
            }`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              ref={containerRef}
              className="w-full h-full rounded-[2rem] overflow-hidden relative select-none cursor-ew-resize"
              onMouseDown={(e) => {
                e.preventDefault();
                setIsDragging(true);
                handleMove(e.clientX);
              }}
              onTouchStart={(e) => {
                setIsDragging(true);
                if (e.touches && e.touches[0]) {
                  handleMove(e.touches[0].clientX);
                }
              }}
            >
              {/* After Image (Always underneath) */}
              <img
                src={transformations[0].after}
                alt="After Makeup"
                draggable="false"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute bottom-6 right-6 z-20 py-2 px-4 rounded-xl glass-dark font-sans text-xs font-bold uppercase tracking-wider text-gold-400 shadow-md">
                ✨ After Transformation
              </div>

              {/* Before Image (Clipping mask on top) */}
              <div
                className="absolute inset-0 w-full h-full z-10 overflow-hidden"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={transformations[0].before}
                  alt="Before Makeup"
                  draggable="false"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute bottom-6 left-6 z-20 py-2 px-4 rounded-xl glass-light font-sans text-xs font-bold uppercase tracking-wider text-maroon-900 shadow-md">
                  Before Makeup
                </div>
              </div>

              {/* Slider Line Divider */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 via-roseGold-500 to-maroon-500 z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Glow ring */}
                <div className="absolute inset-0 bg-gold-400 blur-sm opacity-50"></div>
              </div>

              {/* Slider Handle */}
              <div
                className="slider-handle"
                style={{ left: `${sliderPosition}%` }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onTouchStart={() => setIsDragging(true)}
              >
                <ArrowLeftRight className="w-5 h-5 animate-pulse-soft" />
              </div>
            </div>
          </motion.div>

          {/* Description Card */}
          <motion.div
            className={`max-w-xl text-center mt-8 p-6 rounded-2xl border ${
              darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/40 border-roseGold-100'
            }`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-serif text-xl font-bold mb-2 text-gradient-gold">
              {transformations[0].title}
            </h4>
            <p className={`text-xs font-light leading-relaxed ${darkMode ? 'text-cream-200/80' : 'text-maroon-950/70'}`}>
              {transformations[0].desc}
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default BeforeAfter;
