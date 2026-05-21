import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'About Roshni', href: '#about' },
    { name: 'Services Menu', href: '#services' },
    { name: 'Henna Gallery', href: '#portfolio' },
    { name: 'Skincare Blog', href: '#blog' },
    { name: 'Transformations', href: '#before-after' }
  ];

  return (
    <footer className={`py-12 border-t transition-all ${
      darkMode ? 'bg-maroon-950/40 border-white/5' : 'bg-roseGold-50/50 border-roseGold-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-dashed border-roseGold/10">
          
          {/* Brand & Socials */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-full ${darkMode ? 'bg-white/5 text-gold-400' : 'bg-white text-roseGold-500 shadow-sm'}`}>
                <Sparkles className="w-4 h-4 animate-pulse-soft" />
              </div>
              <span className="font-serif text-xl font-bold tracking-wide">
                Roshni Studio<span className="text-gold-500 font-sans">.</span>
              </span>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/rosshh__007"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Roshni on Instagram"
                className={`p-2 rounded-xl border transition-all ${
                  darkMode 
                    ? 'border-white/5 bg-white/5 text-gold-400 hover:text-gold-300 hover:bg-white/10 hover:shadow-glow-gold' 
                    : 'border-roseGold-100 bg-white text-roseGold-600 hover:text-roseGold-500 hover:shadow-md'
                }`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a
                href="https://wa.me/917048843070"
                target="_blank"
                rel="noreferrer"
                aria-label="Contact on WhatsApp"
                className={`p-2 rounded-xl border transition-all ${
                  darkMode 
                    ? 'border-white/5 bg-white/5 text-gold-400 hover:text-gold-300 hover:bg-white/10 hover:shadow-glow-gold' 
                    : 'border-roseGold-100 bg-white text-roseGold-600 hover:text-roseGold-500 hover:shadow-md'
                }`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
              <a
                href="tel:+917048843070"
                aria-label="Call Roshni Studio"
                className={`p-2 rounded-xl border transition-all ${
                  darkMode 
                    ? 'border-white/5 bg-white/5 text-gold-400 hover:text-gold-300 hover:bg-white/10 hover:shadow-glow-gold' 
                    : 'border-roseGold-100 bg-white text-roseGold-600 hover:text-roseGold-500 hover:shadow-md'
                }`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-medium">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`transition-colors ${
                  darkMode ? 'text-cream-200 hover:text-gold-400' : 'text-maroon-500 hover:text-roseGold-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] font-medium opacity-60">
          <p>© {currentYear} Roshni Beauty &amp; Mehndi Studio. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" /> for ultimate beauty &amp; trust
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
