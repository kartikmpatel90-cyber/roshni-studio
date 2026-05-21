import React from 'react';
import { Award, Heart, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const About = ({ darkMode }) => {
  const trustBadges = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Certified Artist',
      desc: 'Professionally trained and certified from leading international makeup academies.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Bridal Specialist',
      desc: 'Crafted over 500+ exquisite bridal makeovers and complex mehndi patterns.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Home Service Available',
      desc: 'Premium, hygiene-focused beauty service delivered at the comfort of your doorstep.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background soft glow elements */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-roseGold-200/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gold-400/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Premium Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-[2.5rem] p-3 premium-border shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={`w-full h-full rounded-[2rem] overflow-hidden relative ${darkMode ? 'bg-maroon-900/50' : 'bg-roseGold-50'}`}>
                {/* Simulated Portrait with High-Fashion Style Graphic */}
                <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center">
                  <div className="w-32 h-32 rounded-full border-4 border-gold-500/50 flex items-center justify-center mb-6 overflow-hidden bg-gradient-to-tr from-maroon-500 to-roseGold-500 shadow-lg relative group cursor-pointer">
                    {/* Primary Image: Roshni's Real Portrait */}
                    <img 
                      src="/roshni_profile_real.jpg" 
                      alt="Roshni - Founder & Principal Artist" 
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-105" 
                    />
                    {/* Hover Image: Roshni's Real Couple Photo */}
                    <img 
                      src="/roshni_couple_real.jpg" 
                      alt="Roshni & Partner" 
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-0 group-hover:opacity-100 group-hover:scale-110" 
                    />
                    {/* Elegant hover overlay */}
                    <div className="absolute inset-0 bg-maroon-950/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <span className="text-[10px] font-bold tracking-widest text-gold-400 uppercase drop-shadow-md">Our Story</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-wide text-gradient-gold mb-1">Roshni</h3>
                  <p className={`text-xs uppercase tracking-widest font-semibold ${darkMode ? 'text-cream-200/60' : 'text-maroon-500/70'}`}>
                    Founder &amp; Principal Artist
                  </p>
                  
                  {/* Decorative Elements */}
                  <div className="flex gap-1.5 mt-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <div className={`mt-8 px-4 py-2 rounded-xl text-[11px] font-medium tracking-wide ${darkMode ? 'bg-white/5 border border-white/5' : 'bg-roseGold-50/80 border border-roseGold-100'}`}>
                    ✨ Making brides glow since 2018
                  </div>
                </div>

                {/* Glassmorphic card overlay */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-light dark:glass-dark border border-white/10 flex items-center gap-3">
                  <div className="p-2.5 rounded-full bg-gold-500 text-maroon-900">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider">100% Satisfaction</h4>
                    <p className={`text-[10px] ${darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'}`}>Premium materials only.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Introduction & Experience details */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
                MEET THE ARTIST
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                Crafting Luxury Transformations with <span className="text-gradient-rose font-serif italic">Passion &amp; Precision</span>
              </h2>
              <p className={`text-base font-light mb-6 leading-relaxed ${darkMode ? 'text-cream-50/80' : 'text-maroon-950/70'}`}>
                Hi, I'm Roshni. For over 8 years, I have worked as a professional beauty consultant, bridal makeup specialist, and custom mehndi artist. My goal is to make every woman look and feel like an absolute queen on her special day.
              </p>
              <p className={`text-base font-light mb-8 leading-relaxed ${darkMode ? 'text-cream-50/80' : 'text-maroon-950/70'}`}>
                I believe beauty care is an art form. By blending modern cosmetic techniques with high-end, organic skincare routines, I deliver exceptional makeovers that highlight your unique characteristics while keeping you extremely comfortable.
              </p>
            </motion.div>

            {/* Trust badges grid */}
            <div className="grid md:grid-cols-3 gap-6 pt-6 border-t border-dashed border-roseGold/20">
              {trustBadges.map((badge, idx) => (
                <motion.div
                  key={badge.title}
                  className={`p-5 rounded-2xl border transition-all duration-300 ${
                    darkMode
                      ? 'bg-maroon-950/20 border-white/5 hover:border-gold-500/20 hover:bg-maroon-950/40'
                      : 'bg-white/50 border-roseGold-100 hover:border-roseGold-300 hover:bg-white'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className={`p-2.5 rounded-xl inline-block mb-3.5 ${darkMode ? 'bg-white/5 text-gold-400' : 'bg-roseGold-50 text-roseGold-500'}`}>
                    {badge.icon}
                  </div>
                  <h4 className="font-serif text-base font-bold mb-1.5 tracking-wide">{badge.title}</h4>
                  <p className={`text-xs font-light leading-relaxed ${darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'}`}>
                    {badge.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
