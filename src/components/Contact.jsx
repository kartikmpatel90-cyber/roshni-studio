import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, MessageCircle, Sparkles, Map } from 'lucide-react';

const Contact = ({ darkMode, openBookingModal }) => {
  const contactDetails = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Call or Text',
      val: '+91 70488 43070',
      action: 'tel:+917048843070',
      label: 'Call Now'
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      title: 'WhatsApp Chat',
      val: '+91 70488 43070',
      action: 'https://wa.me/917048843070?text=Hi%20Roshni,%20I%20would%20like%20to%20know%20more%20about%20your%20bridal/mehndi%20services.',
      label: 'Chat Now'
    },
    {
      icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
      title: 'Instagram Portfolio',
      val: '@rosshh__007',
      action: 'https://www.instagram.com/rosshh__007',
      label: 'Follow Us'
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Our Studio Address',
      val: 'Sector 5, Near Royal Plaza, New Delhi, Delhi 110001',
      action: '#',
      label: 'Get Directions'
    }
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '10:00 AM - 08:00 PM' },
    { day: 'Saturday - Sunday', hours: '09:00 AM - 09:00 PM' },
    { day: 'Bridal Bookings', hours: '24/7 (Prior Appointment Required)' }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Connect with <span className="text-gradient-rose font-serif">Our Studio</span>
          </h2>
          <p className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}>
            Ready to book your transformation session? Fill our booking form or reach out directly via call, message, or social platforms.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-12 gap-12 mb-20 items-stretch">
          
          {/* Column 1: Details & Hours */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            {/* Quick Contacts */}
            <motion.div
              className={`p-8 rounded-[2.5rem] border premium-border ${
                darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/60 border-roseGold-100'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-8 pb-4 border-b border-dashed border-roseGold/10">
                <div className="w-12 h-12 rounded-full border-2 border-gold-500/50 overflow-hidden shadow-md">
                  <img src="/roshni_profile_real.jpg" alt="Roshni" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold tracking-wide text-gradient-gold">
                    Contact Roshni
                  </h3>
                  <p className={`text-[10px] tracking-widest font-semibold uppercase ${darkMode ? 'text-cream-200/50' : 'text-maroon-500/50'}`}>
                    Available for Bookings &amp; Inquiries
                  </p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {contactDetails.map((det) => (
                  <div key={det.title} className="flex flex-col justify-between">
                    <div>
                      <div className={`p-2.5 rounded-xl inline-block mb-3 ${
                        darkMode ? 'bg-white/5 text-gold-400' : 'bg-roseGold-50 text-roseGold-500'
                      }`}>
                        {det.icon}
                      </div>
                      <h4 className="text-xs font-bold uppercase tracking-wider mb-1 opacity-60">
                        {det.title}
                      </h4>
                      <p className={`text-xs font-medium leading-relaxed mb-3 ${
                        darkMode ? 'text-cream-50' : 'text-maroon-950'
                      }`}>
                        {det.val}
                      </p>
                    </div>
                    {det.action !== '#' && (
                      <a
                        href={det.action}
                        target="_blank"
                        rel="noreferrer"
                        className={`text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1 hover:underline ${
                          darkMode ? 'text-gold-400 hover:text-gold-300' : 'text-roseGold-600 hover:text-roseGold-500'
                        }`}
                      >
                        {det.label} &rarr;
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Business Hours */}
            <motion.div
              className={`p-8 rounded-[2.5rem] border premium-border ${
                darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/60 border-roseGold-100'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="font-serif text-xl font-bold mb-6 tracking-wide text-gradient-gold flex items-center gap-2">
                <Clock className="w-5 h-5 animate-pulse-soft" />
                Business Timings
              </h3>
              <div className="space-y-4">
                {businessHours.map((bh) => (
                  <div key={bh.day} className="flex justify-between items-center text-xs py-2 border-b border-dashed border-roseGold/10">
                    <span className="font-medium opacity-80">{bh.day}</span>
                    <span className={`font-semibold ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>{bh.hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Column 2: Premium Map Card */}
          <div className="lg:col-span-6 flex items-stretch">
            <motion.div
              className={`w-full p-3 rounded-[2.5rem] border premium-border shadow-2xl flex flex-col justify-between ${
                darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/60 border-roseGold-100'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={`w-full h-full rounded-[2rem] overflow-hidden relative flex flex-col justify-center items-center p-6 text-center ${
                darkMode ? 'bg-maroon-900/40' : 'bg-roseGold-50/40'
              }`}>
                {/* Styled Map Graphic Icon */}
                <div className={`p-6 rounded-full mb-6 ${
                  darkMode ? 'bg-white/5 text-gold-400 shadow-glow-gold' : 'bg-roseGold-100 text-roseGold-600'
                }`}>
                  <Map className="w-14 h-14 animate-pulse-soft" />
                </div>
                
                <h3 className="font-serif text-2xl font-bold mb-3 tracking-wide text-gradient-gold">
                  Locate Our Studio
                </h3>
                <p className={`text-xs max-w-sm font-light leading-relaxed mb-8 ${
                  darkMode ? 'text-cream-200/80' : 'text-maroon-950/80'
                }`}>
                  We are conveniently situated in Sector 5, near the Royal Plaza main street. Visit our deluxe studio for your trials, or navigate the custom route map.
                </p>

                {/* Google Map Trigger Button */}
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-btn liquid-btn-primary flex items-center gap-2 px-8 py-3.5 text-xs"
                >
                  <MapPin className="w-4 h-4" />
                  Open in Google Maps
                </a>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Local SEO Requirements Panel */}
        <motion.div
          className={`p-8 rounded-[2.5rem] border ${
            darkMode ? 'bg-maroon-950/10 border-white/5' : 'bg-roseGold-50/50 border-roseGold-100'
          }`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className={`p-4 rounded-2xl ${
              darkMode ? 'bg-white/5 text-gold-400' : 'bg-white text-roseGold-500 shadow-sm'
            }`}>
              <Sparkles className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2 tracking-wide">
                Best Beauty Parlour &amp; Mehndi Artist in Your Area
              </h3>
              <p className={`text-xs sm:text-sm font-light leading-relaxed mb-4 ${
                darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'
              }`}>
                Searching for the top <strong>beauty parlour near me</strong>, expert <strong>mehndi artist near me</strong>, or premium <strong>bridal makeup near me</strong>? Roshni Beauty &amp; Mehndi Studio is your trusted local beauty sanctuary. We serve local nearby customers with unparalleled dedication.
              </p>
              
              {/* Keywords Tag cloud for SEO ranking */}
              <div className="flex flex-wrap gap-2">
                {[
                  'beauty parlour near me',
                  'mehndi artist near me',
                  'bridal makeup',
                  'party makeup',
                  'skincare tips',
                  'home beauty service',
                  'hair styling',
                  'hydra facial'
                ].map((keyword) => (
                  <span
                    key={keyword}
                    className={`text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      darkMode ? 'bg-white/5 border border-white/5 text-cream-200' : 'bg-white border border-roseGold-100 text-maroon-500'
                    }`}
                  >
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
