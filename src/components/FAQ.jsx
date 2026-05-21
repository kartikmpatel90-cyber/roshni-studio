import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ = ({ darkMode }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: 'Do you provide bridal makeup trials before the wedding?',
      a: 'Yes, we provide premium bridal trial makeups. During the trial session, we experiment with different styles, colors, and contouring techniques to find the perfect look for your wedding. Trials are chargeable but fully adjusted against your final booking amount.'
    },
    {
      q: 'Do you travel to the wedding venue or home for services?',
      a: 'Absolutely! We specialize in premium home and venue services. Whether it is your residence, a hotel, or an outstation wedding resort, our team travels directly to the spot with fully sanitised kits to ensure a stress-free experience.'
    },
    {
      q: 'What cosmetic and makeup brands do you use?',
      a: 'We only use premium, globally recognized cosmetics to guarantee zero skin irritation and high-definition photography outcomes. Our kit features luxury brands like MAC, Estée Lauder, Huda Beauty, NARS, Too Faced, Anastasia Beverly Hills, and premium organic skincare treatments.'
    },
    {
      q: 'How long does custom bridal mehndi stain last and how do I care for it?',
      a: 'A high-quality organic mehndi stain usually lasts 7 to 14 days, peaking in color intensity on the 2nd day. To secure the darkest shade, keep henna paste on for at least 6–8 hours, apply our homemade lemon-sugar glaze, and strictly avoid water contact during the initial 12 hours.'
    },
    {
      q: 'How early should I book my bridal packages?',
      a: 'Since wedding seasons in our area are highly requested, we strongly recommend booking your bridal makeup and mehndi packages at least 3 to 6 months in advance to reserve your preferred date and time slot.'
    }
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Commonly Asked <span className="text-gradient-gold font-serif">Inquiries</span>
          </h2>
          <p className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}>
            Have questions about bridal schedules, home services, or custom design stains? Find our detailed answers below or connect with us directly!
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <motion.div
                key={idx}
                className={`rounded-[1.8rem] border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? darkMode
                      ? 'bg-maroon-950/30 border-gold-500/20'
                      : 'bg-white border-roseGold-200 shadow-md'
                    : darkMode
                      ? 'bg-maroon-950/10 border-white/5 hover:bg-maroon-950/20'
                      : 'bg-white/50 border-roseGold-100 hover:bg-white hover:shadow-sm'
                }`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                {/* Accordion Trigger */}
                <button
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  onClick={() => setActiveIndex(isOpen ? null : idx)}
                >
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wide pr-4">
                    {faq.q}
                  </span>
                  <div className={`p-2 rounded-full transition-all duration-300 ${
                    isOpen
                      ? darkMode ? 'bg-gold-500 text-maroon-950' : 'bg-roseGold-500 text-cream-50'
                      : darkMode ? 'bg-white/5 text-gold-400' : 'bg-roseGold-50 text-roseGold-600'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className={`px-6 pb-6 text-xs sm:text-sm font-light leading-relaxed border-t border-dashed ${
                        darkMode ? 'text-cream-200/80 border-white/5' : 'text-maroon-950/70 border-roseGold-100'
                      }`}>
                        <p className="mt-4">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
