import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Sparkles, MessageCircle } from 'lucide-react';

const Booking = ({ isOpen, onClose, selectedService, darkMode }) => {
  const isDark = darkMode || (typeof document !== 'undefined' && document.documentElement.classList.contains('dark'));

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Pre-select service when modal is opened from a specific service card
  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    } else {
      setFormData(prev => ({ ...prev, service: '' }));
    }
    setSubmitted(false);
    setError('');
  }, [selectedService, isOpen]);

  const servicesList = [
    'Bridal Makeup',
    'Party Makeup',
    'Bridal Mehndi Design',
    'Premium Hair Styling',
    'Facial & Cleanup',
    'Skin Care & Therapy',
    'Beauty Consultation',
    'Home Beauty Service'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
      setError('Please fill in all required fields.');
      return;
    }
    
    // Clear error & set success submitted state
    setError('');
    setSubmitted(true);
  };

  const handleWhatsAppBooking = () => {
    // Generate pre-filled message URL
    const messageText = `Hi Roshni, I would like to book a session:
- Name: ${formData.name}
- Phone: ${formData.phone}
- Service: ${formData.service}
- Date: ${formData.date}
- Time: ${formData.time}
- Note: ${formData.message || 'None'}`;
    
    const encoded = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/917048843070?text=${encoded}`;
    window.open(waUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="max-w-md w-full rounded-[2.5rem] border overflow-hidden p-6 sm:p-8 relative shadow-2xl transition-all"
            style={{
              backgroundColor: isDark ? '#0D0204' : '#ffffff',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#EEC2C7'
            }}
            initial={{ scale: 0.95, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-5 right-5 p-2 rounded-full border transition-all z-20"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7',
                color: isDark ? '#FDF6EC' : '#4A0E17',
                backgroundColor: 'transparent'
              }}
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              // Form Content
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-center mb-5">
                  <div className="inline-flex p-3 rounded-full text-roseGold-500 dark:text-gold-400 mb-3"
                    style={{ backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(183, 110, 121, 0.1)' }}
                  >
                    <Calendar className="w-6 h-6 animate-pulse-soft" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-wide" style={{ color: isDark ? '#FDF6EC' : '#190306' }}>
                    Reserve Your Session
                  </h3>
                  <p className="text-xs font-light opacity-75 mt-1" style={{ color: isDark ? '#F7E8D0' : '#4A0E17' }}>
                    Book premium bridal makeup, hair style, or customized mehndi.
                  </p>
                </div>

                {error && (
                  <div className="p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-center">
                    {error}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-80" style={{ color: isDark ? '#D4AF37' : '#4A0E17' }}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm transition-all font-medium"
                    style={{
                      colorScheme: isDark ? 'dark' : 'light',
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(74, 14, 23, 0.03)',
                      color: isDark ? '#FDF6EC' : '#190306',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7'
                    }}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-80" style={{ color: isDark ? '#D4AF37' : '#4A0E17' }}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm transition-all font-medium"
                    style={{
                      colorScheme: isDark ? 'dark' : 'light',
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(74, 14, 23, 0.03)',
                      color: isDark ? '#FDF6EC' : '#190306',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7'
                    }}
                  />
                </div>

                {/* Service Select */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-80" style={{ color: isDark ? '#D4AF37' : '#4A0E17' }}>
                    Select Service <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm transition-all font-medium"
                    style={{
                      colorScheme: isDark ? 'dark' : 'light',
                      backgroundColor: isDark ? '#190306' : '#F9F1F2',
                      color: isDark ? '#FDF6EC' : '#190306',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7'
                    }}
                  >
                    <option value="" disabled style={{ backgroundColor: isDark ? '#190306' : '#ffffff', color: isDark ? 'rgba(253, 246, 236, 0.6)' : 'rgba(25, 3, 6, 0.6)' }}>Choose a service</option>
                    {servicesList.map(s => (
                      <option key={s} value={s} style={{ backgroundColor: isDark ? '#190306' : '#ffffff', color: isDark ? '#FDF6EC' : '#190306' }}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-80" style={{ color: isDark ? '#D4AF37' : '#4A0E17' }}>
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm transition-all font-medium"
                      style={{
                        colorScheme: isDark ? 'dark' : 'light',
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(74, 14, 23, 0.03)',
                        color: isDark ? '#FDF6EC' : '#190306',
                        borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7'
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-80" style={{ color: isDark ? '#D4AF37' : '#4A0E17' }}>
                      Time Slot <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      required
                      value={formData.time}
                      onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm transition-all font-medium"
                      style={{
                        colorScheme: isDark ? 'dark' : 'light',
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(74, 14, 23, 0.03)',
                        color: isDark ? '#FDF6EC' : '#190306',
                        borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7'
                      }}
                    />
                  </div>
                </div>

                {/* Custom Requests */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-80" style={{ color: isDark ? '#D4AF37' : '#4A0E17' }}>
                    Custom Requests (Optional)
                  </label>
                  <textarea
                    placeholder="Tell us about skin type, mehndi length, etc."
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    rows="2"
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm resize-none transition-all font-medium"
                    style={{
                      colorScheme: isDark ? 'dark' : 'light',
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(74, 14, 23, 0.03)',
                      color: isDark ? '#FDF6EC' : '#190306',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#EEC2C7'
                    }}
                  />
                </div>

                {/* Submit Actions */}
                <div className="flex flex-col gap-3.5 pt-2">
                  <button
                    type="submit"
                    className="w-full liquid-btn liquid-btn-primary py-4 text-xs font-bold"
                  >
                    Request Appointment
                  </button>

                  <div className="flex items-center my-1">
                    <div className="flex-1 border-t" style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#EEC2C7' }}></div>
                    <span className="px-3 text-[10px] uppercase font-bold tracking-widest opacity-50" style={{ color: isDark ? '#FDF6EC' : '#4A0E17' }}>OR</span>
                    <div className="flex-1 border-t" style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#EEC2C7' }}></div>
                  </div>

                  <a
                    href="https://wa.me/917048843070?text=Hi%20Roshni,%20I%20would%20like%20to%20book%20a%20session%20for%20bridal/mehndi/beauty%20services."
                    target="_blank"
                    rel="noreferrer"
                    className="w-full liquid-btn liquid-btn-whatsapp py-4 text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4.5 h-4.5 fill-white" />
                    <span>Book via WhatsApp: +91 70488 43070</span>
                  </a>
                </div>
              </form>
            ) : (
              // Success Screen
              <motion.div
                className="text-center py-6 space-y-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="inline-flex p-4 rounded-full bg-green-500/10 text-green-500 mb-2">
                  <Sparkles className="w-12 h-12 animate-pulse-soft" />
                </div>
                
                <h3 className="font-serif text-2xl font-bold tracking-wide text-gradient-gold">
                  Request Confirmed!
                </h3>
                
                <div className="text-xs font-light space-y-3 opacity-90 max-w-sm mx-auto leading-relaxed" style={{ color: isDark ? '#FDF6EC' : '#190306' }}>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Your appointment request for <strong>{formData.service}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong> has been logged!
                  </p>
                  <p>
                    We will review the slots and contact you shortly. To confirm instantly and secure your spot, please click the WhatsApp button below to send details directly!
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-4">
                  {/* Instantly notify WhatsApp */}
                  <button
                    onClick={handleWhatsAppBooking}
                    className="w-full liquid-btn liquid-btn-whatsapp py-4 text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    Confirm via WhatsApp: +91 70488 43070
                  </button>

                  <button
                    onClick={onClose}
                    className="w-full liquid-btn liquid-btn-secondary py-3.5 text-xs"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Booking;
