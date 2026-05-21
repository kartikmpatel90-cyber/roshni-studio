import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingWhatsApp = () => {
  const waUrl = 'https://wa.me/917048843070?text=Hi%20Roshni,%20I%20would%20like%20to%20book%20an%20appointment%20with%20you%20for%20bridal/mehndi/beauty%20services.';

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center border border-white/20"
      style={{
        boxShadow: '0 8px 32px rgba(37, 211, 102, 0.4)'
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      whileHover={{ y: -5 }}
    >
      {/* soft pulse aura */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] -z-10 animate-ping opacity-30"></span>
      <MessageCircle className="w-7 h-7 fill-white" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
