import React from 'react';
import { Sparkles, Heart, Scissors, Flower, Smile, UserCheck, ShieldCheck, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = ({ darkMode, openBookingModal }) => {
  const services = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Bridal Makeup',
      desc: 'Complete luxury HD makeup, eyelash extension, contouring, and hairstyling designed to make you look radiant on your wedding day.',
      price: '₹14,999 onwards',
      badge: 'Bestseller'
    },
    {
      icon: <Smile className="w-8 h-8" />,
      title: 'Party Makeup',
      desc: 'Flawless makeup and hair arrangements for festivals, engagements, parties, and pre-wedding shoots, highlighting your best features.',
      price: '₹3,499 onwards',
      badge: 'Popular'
    },
    {
      icon: <Flower className="w-8 h-8" />,
      title: 'Bridal Mehndi Design',
      desc: 'Intricate custom henna patterns covering arms and feet, blending traditional Rajasthani, Arabic, and modern portrait styles.',
      price: '₹4,999 onwards',
      badge: 'Specialist'
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: 'Premium Hair Styling',
      desc: 'Curls, structural buns, braids, extensions, blow-dry, and professional hair spa treatments tailored to your face structure.',
      price: '₹1,999 onwards',
      badge: null
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Facial & Cleanup',
      desc: 'Advanced luxury facials including HydraFacial, O3+ glow, fruit detox, and gold radiance therapies for immediate skin brightening.',
      price: '₹1,499 onwards',
      badge: null
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Skin Care & Therapy',
      desc: 'Scientific herbal therapies, anti-tanning solutions, and glowing skin cleanup packages using premium organic ingredients.',
      price: '₹1,199 onwards',
      badge: null
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: 'Beauty Consultation',
      desc: 'Personalized 1-on-1 skin diagnostics, pre-bridal diet tips, hair health review, and customized wedding schedule planning.',
      price: 'Free with Booking',
      badge: 'Free'
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Home Beauty Service',
      desc: 'Experience our complete premium salon setup delivered in the comfort, privacy, and safety of your own home with fully sanitized gear.',
      price: 'Standard + ₹499 only',
      badge: 'Convenient'
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Glow balls */}
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35%] h-[35%] rounded-full bg-roseGold-300/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            OUR PREMIUM MENU
          </motion.span>
          <motion.h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Indulge in Exquisite <span className="text-gradient-gold font-serif">Beauty Rituals</span>
          </motion.h2>
          <motion.p
            className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Explore our curated menu of beauty, bridal makeup, hairstyling, and customized mehndi packages designed to provide a highly therapeutic experience.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`p-6 rounded-[2rem] border relative flex flex-col justify-between transition-all duration-500 hover:shadow-2xl premium-border ${
                darkMode
                  ? 'bg-maroon-950/20 border-white/5 hover:bg-maroon-950/50 hover:shadow-glow-rose/10'
                  : 'bg-white/60 border-roseGold-100 hover:bg-white hover:shadow-roseGold-200/40'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
            >
              {/* Badge */}
              {service.badge && (
                <span className={`absolute top-4 right-4 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  service.badge === 'Bestseller' || service.badge === 'Specialist'
                    ? 'bg-gold-500 text-maroon-950 shadow-sm'
                    : 'bg-roseGold-500 text-cream-50'
                }`}>
                  {service.badge}
                </span>
              )}

              {/* Service content */}
              <div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md ${
                  darkMode ? 'bg-white/5 text-gold-400' : 'bg-roseGold-50 text-roseGold-500'
                }`}>
                  {service.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3 tracking-wide">{service.title}</h3>
                <p className={`text-xs font-light leading-relaxed mb-6 ${darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'}`}>
                  {service.desc}
                </p>
              </div>

              {/* Pricing & CTA */}
              <div className="pt-4 border-t border-dashed border-roseGold/10 flex items-center justify-between gap-2">
                <div>
                  <span className={`text-[10px] uppercase tracking-wider opacity-60 block ${darkMode ? 'text-cream-100' : 'text-maroon-950'}`}>
                    Starting from
                  </span>
                  <span className="text-sm font-bold text-gradient-gold">
                    {service.price}
                  </span>
                </div>
                <button
                  onClick={() => openBookingModal(service.title)}
                  className="liquid-btn liquid-btn-primary px-4 py-2 text-xs font-semibold"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
