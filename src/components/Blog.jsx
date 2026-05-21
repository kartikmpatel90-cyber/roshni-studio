import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calendar, Clock, X } from 'lucide-react';

const Blog = ({ darkMode }) => {
  const [selectedPost, setSelectedPost] = useState(null);

  const posts = [
    {
      id: 1,
      title: 'Daily Skin Care Routine for Natural Radiance',
      desc: 'Discover the essential five-step morning and night skincare sequence to preserve moisture, combat oxidation, and maintain natural elasticity.',
      content: `A structured daily skincare routine is crucial to keeping your skin radiant and healthy. By following these 5 steps, you can secure long-term cellular hydration:\n\n1. Double Cleansing: Use an organic oil-based cleanser followed by a gentle foaming wash to clean pores without dry outcomes.\n2. Hydrating Toner: Apply an alcohol-free toner with hyaluronic acid or rose extracts to balance pH and prep cells.\n3. Antioxidant Serum: Use a Vitamin C serum in the morning to protect against pollution and UV damage, and Retinol at night for cellular renewal.\n4. Nutrient Moisturizer: Seal everything with a premium cream containing ceramides to lock down your moisture barrier.\n5. Sunscreen protection: Never skip SPF 50 broad-spectrum defense!`,
      date: 'May 18, 2026',
      readTime: '3 min read',
      category: 'Skin Care',
      img: '/luxury_facial_glow.png'
    },
    {
      id: 2,
      title: 'The Ultimate Pre-Bridal Glow Guide',
      desc: 'A comprehensive 3-month beauty timeline for brides-to-be, covering diet adjustments, facial schedules, and hydration tricks.',
      content: `Preparing for your wedding day requires a holistic beauty roadmap. Start this process at least 90 days before your ceremony:\n\n- 90 Days Before: Schedule deep hydration facials and transition to a diet rich in antioxidants, leafy greens, and citrus fruits. Drink at least 3 liters of water daily.\n- 60 Days Before: Begin customized hair health therapies and start testing bridal makeup looks. Regular exfoliation should be done twice a week.\n- 30 Days Before: Finalize your trial designs. Avoid trying completely new skincare brands to prevent potential allergic triggers.\n- 7 Days Before: Undergo final soothing cleanup and deep conditioning spa treatments. Get plenty of deep, restorative sleep!`,
      date: 'May 12, 2026',
      readTime: '5 min read',
      category: 'Bridal',
      img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Restoring Volume & Shine: Hair Care Secret',
      desc: 'Expert recommendations for reviving damaged, heat-treated hair using chemical-free oils and simple weekly deep-conditioning rituals.',
      content: `Frequent heat styling and chemical treatments can strip hair of its natural protective lipids. Follow these secrets to restore structural shine:\n\n1. Organic Oil Massage: Blend extra-virgin coconut oil, almond oil, and a few drops of rosemary essential oil. Warm slightly and massage directly into hair follicles.\n2. Cold Rinsing: Always finish your wash with a lukewarm or cold rinse to close the hair cuticle, sealing in nutrients and boosting light reflection.\n3. Microfiber Drying: Swap harsh cotton towels for soft microfiber wraps. Cotton creates friction, leading to frizz and structural micro-tears.`,
      date: 'May 05, 2026',
      readTime: '4 min read',
      category: 'Hair Care',
      img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      title: 'Bridal Makeup: Airbrush vs HD Makeup',
      desc: 'Unbiased breakdown of the core cosmetic technologies to help you decide the best makeup finish for your unique skin type.',
      content: `Choosing the right bridal makeup technique is essential for matching your skin texture and camera aesthetics:\n\n- HD Makeup: Employs micro-milled, light-scattering pigments that look incredibly natural in high-definition photographs and to the naked eye. Excellent for dry to normal skin types.\n- Airbrush Makeup: Utilizes compressed air to spray a fine, silicone-based mist over the face. This creates a completely waterproof, transfers-proof shield that lasts 18+ hours. Perfect for oily, combination, or humid conditions.`,
      date: 'Apr 28, 2026',
      readTime: '3 min read',
      category: 'Makeup',
      img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 5,
      title: 'Natural Beauty Hacks from Kitchen Ingredients',
      desc: 'Restore skin brightness and exfoliate dead cells safely using organic scrubs made from honey, turmeric, and oatmeal.',
      content: `You can discover remarkable skincare solutions right inside your kitchen pantry. Try these 100% natural, chemical-free therapies:\n\n1. Turmeric & Honey Glow Mask: Combine 1/2 teaspoon organic turmeric powder with 2 tablespoons honey. Apply for 15 minutes to reduce hyperpigmentation and boost dermal glow.\n2. Oatmeal Exfoliator: Mix ground oatmeal with yogurt to make a soothing, lactic-acid rich scrub that sweeps away dead cells while reducing inflammation.\n3. Cucumber Soother: Apply freshly pureed cucumber under eyes to instantly depuff and hydrate tired tissue cells.`,
      date: 'Apr 15, 2026',
      readTime: '4 min read',
      category: 'DIY Glow',
      img: '/organic_beauty_hacks.png'
    }
  ];

  return (
    <section id="blog" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-bold uppercase tracking-widest mb-3 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
            BEAUTY CARE &amp; TIPS BLOG
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Roshni’s Secrets to <span className="text-gradient-rose font-serif">Timeless Elegance</span>
          </h2>
          <p className={`text-base font-light ${darkMode ? 'text-cream-50/70' : 'text-maroon-950/65'}`}>
            Stay updated with expert skincare guidance, makeup breakdowns, haircare rituals, and natural beauty remedies curated directly by Roshni.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              className={`rounded-[2.5rem] overflow-hidden border flex flex-col justify-between p-4 transition-all duration-500 premium-border hover:-translate-y-2 hover:shadow-2xl ${
                darkMode
                  ? 'bg-maroon-950/20 border-white/5 hover:bg-maroon-950/40 hover:shadow-glow-rose/5'
                  : 'bg-white/60 border-roseGold-100 hover:bg-white hover:shadow-roseGold-200/30'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div>
                {/* Image Wrap */}
                <div className="aspect-[16/10] rounded-[2rem] overflow-hidden relative mb-5 shadow-inner">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className={`absolute bottom-4 left-4 text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${
                    darkMode ? 'bg-gold-500 text-maroon-950 shadow-md' : 'bg-roseGold-500 text-cream-50 shadow-sm'
                  }`}>
                    {post.category}
                  </span>
                </div>

                {/* Meta */}
                <div className={`flex items-center gap-4 text-[10px] uppercase tracking-wider mb-3.5 opacity-60 ${
                  darkMode ? 'text-cream-200' : 'text-maroon-950'
                }`}>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-500" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gold-500" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title & Desc */}
                <h3 className="font-serif text-xl font-bold tracking-wide mb-3 leading-snug transition-colors hover:text-gold-500">
                  {post.title}
                </h3>
                <p className={`text-xs font-light leading-relaxed mb-6 line-clamp-3 ${darkMode ? 'text-cream-200/70' : 'text-maroon-950/70'}`}>
                  {post.desc}
                </p>
              </div>

              {/* Read button */}
              <button
                onClick={() => setSelectedPost(post)}
                className="w-full liquid-btn liquid-btn-primary py-3.5 text-xs flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Read Article
              </button>
            </motion.div>
          ))}
        </div>

        {/* Full Post Modal Popup */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                className={`max-w-2xl w-full rounded-[2.5rem] border overflow-hidden p-6 sm:p-8 relative shadow-2xl ${
                  darkMode ? 'bg-maroon-950 border-white/10' : 'bg-cream-50 border-roseGold-200'
                }`}
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close */}
                <button
                  className={`absolute top-5 right-5 p-2 rounded-full border transition-all ${
                    darkMode ? 'border-white/10 hover:bg-white/5 text-cream-50' : 'border-roseGold-200 hover:bg-roseGold-50 text-maroon-900'
                  }`}
                  onClick={() => setSelectedPost(null)}
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="overflow-y-auto max-h-[75vh] pr-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest mb-2 block ${darkMode ? 'text-gold-400' : 'text-roseGold-600'}`}>
                    {selectedPost.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide leading-tight mb-4 pr-6">
                    {selectedPost.title}
                  </h3>

                  {/* Meta */}
                  <div className={`flex items-center gap-4 text-[10px] uppercase tracking-wider mb-6 opacity-60 ${
                    darkMode ? 'text-cream-200' : 'text-maroon-950'
                  }`}>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gold-500" />
                      <span>{selectedPost.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold-500" />
                      <span>{selectedPost.readTime}</span>
                    </div>
                  </div>

                  {/* Cover */}
                  <div className="aspect-[16/9] rounded-[2rem] overflow-hidden mb-6 shadow-md">
                    <img
                      src={selectedPost.img}
                      alt={selectedPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body Text */}
                  <div className={`text-sm sm:text-base font-light leading-relaxed whitespace-pre-line ${
                    darkMode ? 'text-cream-50/80' : 'text-maroon-950/85'
                  }`}>
                    {selectedPost.content}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Blog;
