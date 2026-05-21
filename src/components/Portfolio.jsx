import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const Portfolio = ({ darkMode }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Bridal Mehndi', 'Arabic Mehndi', 'Simple Mehndi', 'Bridal Makeup', 'Party Makeup'];

  const galleryItems = [
    {
      id: 1,
      category: 'Bridal Mehndi',
      title: 'Baby Shower Handcrafted Art',
      desc: 'Stunning custom baby shower palms featuring delicate floral meshes and customized "Baby Boy" / "Baby Girl" hand-scribed detailing.',
      img: '/real_mehndi_baby_shower.jpg'
    },
    {
      id: 2,
      category: 'Bridal Mehndi',
      title: 'Sacred Rings & Vows',
      desc: 'Traditional bridal palms holding pure gold wedding rings, set against rich handcrafted traditional meshwork and intricate leaf borders.',
      img: '/real_mehndi_wedding_rings.jpg'
    },
    {
      id: 3,
      category: 'Simple Mehndi',
      title: 'Cradle & Sanskrit Blessings',
      desc: 'Intricate custom forearm henna showcasing a custom drawing of a baby sleeping in a cradle alongside hand-scribed Sanskrit blessings.',
      img: '/real_mehndi_cradle_sloka.jpg'
    },
    {
      id: 4,
      category: 'Bridal Makeup',
      title: 'Royal Indian Bridal Glow',
      desc: 'High-definition flawless base, elegant smoky gold eyes, and traditional statement red lips for a timeless wedding look.',
      img: '/royal_bridal_makeup.jpg'
    },
    {
      id: 5,
      category: 'Party Makeup',
      title: 'Glamorous Reception Makeover',
      desc: 'Glamorous soft smoky eyes, glossy nude lips, and structural curls designed to turn heads at any celebration.',
      img: '/party_makeup.png'
    },
    {
      id: 6,
      category: 'Bridal Makeup',
      title: 'Pre-Bridal Skincare & Therapy',
      desc: 'Luxury hydrafacial and herbal glow treatment designed to achieve perfect skin hydration before makeup application.',
      img: '/luxury_facial_glow.png'
    },
    {
      id: 7,
      category: 'Arabic Mehndi',
      title: 'Dates & Footprints Masterpiece',
      desc: 'Intricate forearm milestones design showing custom dates (1994, 1997, 2026) and tiny baby footprints inside a cute heart motif.',
      img: '/real_mehndi_milestones.jpg'
    },
    {
      id: 8,
      category: 'Simple Mehndi',
      title: 'Jewelry Bracelet Mehndi',
      desc: 'Minimalist hanging bead style mimicking premium rings and bracelets on the fingers and wrist.',
      img: '/jewelry_mehndi.png'
    }
  ];

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[10%] left-[-5%] w-[35%] h-[35%] rounded-full bg-roseGold-200/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] rounded-full bg-gold-400/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
            OUR WORK PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Henna Art &amp; <span className="text-gradient-rose font-serif">Mehndi Masterpieces</span>
          </h2>
          <p className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}>
            Browse our gallery of customized designs, showcasing flawless line work, high-quality natural stains, and unique patterns created for our wonderful clients.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`liquid-btn px-5 py-2 text-[10px] tracking-wider uppercase ${
                activeFilter === category
                  ? 'liquid-btn-primary font-bold'
                  : 'liquid-btn-secondary opacity-75'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid Gallery */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`group cursor-pointer p-3 rounded-[2rem] border overflow-hidden transition-all duration-500 premium-border hover:-translate-y-2 hover:shadow-2xl ${
                  darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/60 border-roseGold-100'
                }`}
                onClick={() => setLightboxIndex(index)}
              >
                {/* Image Wrap */}
                <div className="aspect-square rounded-[1.6rem] overflow-hidden relative shadow-inner bg-maroon-950/10">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <motion.div
                      className="p-3.5 rounded-full bg-gold-500 text-maroon-950 shadow-md"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Eye className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>

                {/* Details */}
                <div className="px-3 pt-4 pb-2">
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold tracking-wide mt-1 mb-1.5 transition-colors group-hover:text-gold-500">
                    {item.title}
                  </h4>
                  <p className={`text-[11px] font-light leading-relaxed line-clamp-2 ${darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'}`}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-center items-center p-4 sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 hover:scale-105 transition-all z-50"
                onClick={() => setLightboxIndex(null)}
              >
                <X className="w-6 h-6" />
              </button>

              {/* Slider Controls */}
              <div 
                className="relative max-w-4xl w-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Left Arrow */}
                <button
                  className="absolute left-[-20px] sm:left-[-60px] p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 hover:scale-105 transition-all z-40"
                  onClick={handlePrev}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Lightbox Frame */}
                <motion.div
                  className="bg-maroon-950/40 border border-white/10 rounded-[2.5rem] p-4 max-h-[80vh] flex flex-col items-center justify-center overflow-hidden shadow-2xl relative"
                  initial={{ scale: 0.95, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 20 }}
                >
                  <img
                    src={filteredItems[lightboxIndex].img}
                    alt={filteredItems[lightboxIndex].title}
                    className="max-h-[60vh] max-w-full rounded-[2rem] object-contain shadow-md"
                  />
                  
                  {/* Image Details Caption */}
                  <div className="text-center mt-6 px-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400">
                      {filteredItems[lightboxIndex].category}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-white mt-1 mb-2">
                      {filteredItems[lightboxIndex].title}
                    </h3>
                    <p className="text-xs font-light text-cream-200/80 max-w-md leading-relaxed">
                      {filteredItems[lightboxIndex].desc}
                    </p>
                  </div>
                </motion.div>

                {/* Right Arrow */}
                <button
                  className="absolute right-[-20px] sm:right-[-60px] p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 hover:scale-105 transition-all z-40"
                  onClick={handleNext}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Indicator dots */}
              <div className="flex gap-2 mt-6 z-40">
                {filteredItems.map((_, idx) => (
                  <button
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      lightboxIndex === idx ? 'bg-gold-500 scale-125 shadow-glow-gold' : 'bg-white/20'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(idx);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instagram Interactive Callout Banner */}
        <motion.div
          className={`mt-24 p-8 sm:p-10 rounded-[3rem] border premium-border shadow-2xl relative overflow-hidden ${
            darkMode ? 'bg-maroon-950/20 border-white/5' : 'bg-white/60 border-roseGold-100'
          }`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 60 }}
        >
          {/* Decorative glowing backdrops */}
          <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-pink-500/10 to-gold-500/5 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-maroon-950/5 to-roseGold-200/10 blur-[80px] pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest mb-4 ${
                darkMode ? 'bg-white/5 border-gold-500/30 text-gold-400' : 'bg-roseGold-50 border-roseGold-200 text-roseGold-600'
              }`}>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                <span>Join Our Community</span>
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 leading-tight">
                Follow Roshni's <br />
                <span className="text-gradient-rose font-serif">Daily Mehndi Creations</span>
              </h3>
              <p className={`text-xs sm:text-sm font-light leading-relaxed mb-8 max-w-md ${
                darkMode ? 'text-cream-200/80' : 'text-maroon-950/75'
              }`}>
                Explore full video walkthroughs, client reaction reels, behind-the-scenes makeup styling, and fresh traditional henna designs updated daily on Roshni's official Instagram profile.
              </p>
              
              <motion.a
                href="https://www.instagram.com/rosshh__007"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 liquid-btn liquid-btn-primary px-8 py-3.5 text-xs uppercase"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                <span>Follow @rosshh__007</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </motion.a>
            </div>

            {/* Right Interactive Reels/Posts Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                {
                  id: 'post1',
                  img: '/real_mehndi_wedding_rings.jpg',
                  url: 'https://www.instagram.com/rosshh__007/p/DXe1JNfiDIayZfIc17g5iu-xtYMKjG8nVcW8140/',
                  label: 'Bridal Henna'
                },
                {
                  id: 'post2',
                  img: '/real_mehndi_milestones.jpg',
                  url: 'https://www.instagram.com/rosshh__007/p/DXe1CljiI5XD6kWr_UcDbdCyhL6nIkCrsu3RZI0/',
                  label: 'Arabic Vines'
                },
                {
                  id: 'post3',
                  img: '/real_mehndi_cradle_sloka.jpg',
                  url: 'https://www.instagram.com/rosshh__007/p/DXe03EoiHXJeoQxyxx8r5xEU0bfp8q9Ty78vDo0/',
                  label: 'Mandala Art'
                },
                {
                  id: 'post4',
                  img: '/roshni_masterpiece.png',
                  url: 'https://www.instagram.com/rosshh__007/p/DW_0E0lCNqQZBhCVzx--66CTdUbFpgdiUVKQHM0/',
                  label: '3D Masterpiece'
                }
              ].map((post, idx) => (
                <motion.a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-lg block bg-maroon-950/20"
                  whileHover={{ 
                    scale: 1.04,
                    rotate: idx % 2 === 0 ? 2 : -2,
                    boxShadow: "0 15px 30px -10px rgba(212, 175, 55, 0.2)"
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <img
                    src={post.img}
                    alt={post.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  {/* Subtle glass overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gold-400 mb-0.5">{post.label}</span>
                    <span className="text-[8px] text-white/70 inline-flex items-center gap-1">View Post <ExternalLink className="w-2.5 h-2.5" /></span>
                  </div>
                  
                  {/* Instagram icon badge top right */}
                  <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-white opacity-90 group-hover:bg-gradient-to-tr group-hover:from-gold-600 group-hover:to-pink-600 transition-colors">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Portfolio;
