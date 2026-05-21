import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials = ({ darkMode }) => {
  const reviews = [
    {
      name: 'Priyanka Sharma',
      role: 'Bride (Dec 2025)',
      location: 'Local Client',
      quote: 'Roshni created my absolute dream bridal look! The Rajasthani heavy mehndi was incredibly intricate and stained beautifully dark. The HD makeup stayed flawless for over 14 hours despite all the dancing. Everyone kept asking where I got it done!',
      rating: 5,
    },
    {
      name: 'Aditi Verma',
      role: 'Festival Client',
      location: 'Home Service Client',
      quote: 'Hands down the best home beauty service available near me! Roshni arrived on time with fully sanitized kits. Her skin-glow facial is magic, and the Arabic mehndi she designed for my family during Teej was breathtakingly beautiful.',
      rating: 5,
    },
    {
      name: 'Megha Gupta',
      role: 'Party Makeup Client',
      location: 'Local Client',
      quote: 'Incredible experience! The consultation Roshni provided for my skin was highly scientific and honest. She created a modern, natural-glow party look for my sister’s engagement that suited me perfectly. Super polite and professional.',
      rating: 5,
    }
  ];

  return (
    <section id="reviews" className="py-24 relative overflow-hidden">
      {/* Soft color shadows */}
      <div className="absolute top-[10%] right-[-10%] w-[35%] h-[35%] bg-roseGold-300/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35%] h-[35%] bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
            LOVE FROM OUR CLIENTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Words of <span className="text-gradient-rose font-serif italic">Pure Delight</span>
          </h2>
          <p className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}>
            We take pride in creating beautiful memories. Discover the genuine testimonials shared by our lovely local brides and regular cosmetic care clients.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              className={`p-8 rounded-[2.5rem] border relative flex flex-col justify-between transition-all duration-500 premium-border hover:-translate-y-2 hover:shadow-2xl ${
                darkMode
                  ? 'bg-maroon-950/20 border-white/5 hover:bg-maroon-950/40 hover:shadow-glow-rose/10'
                  : 'bg-white/60 border-roseGold-100 hover:bg-white hover:shadow-roseGold-200/40'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-gold-500/20">
                <Quote className="w-12 h-12" />
              </div>

              <div>
                {/* Rating */}
                <div className="flex gap-1.5 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                {/* Review Text */}
                <p className={`text-sm font-light leading-relaxed italic mb-8 relative z-10 ${
                  darkMode ? 'text-cream-50/90' : 'text-maroon-950/90'
                }`}>
                  "{review.quote}"
                </p>
              </div>

              {/* Author Details */}
              <div className="flex items-center gap-3 pt-5 border-t border-dashed border-roseGold/10">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-gradient-to-tr from-gold-600 to-roseGold-500 text-cream-50 shadow-inner">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold tracking-wide">{review.name}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider opacity-60">
                    <span className="font-semibold">{review.role}</span>
                    <span>•</span>
                    <span>{review.location}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
