import { motion } from 'framer-motion';
import { useState } from 'react';
import { Play } from 'lucide-react';

const creativeWork = [
  // Using placeholders since no real data is provided yet
  { id: 1, category: 'PRESENTATIONS', title: 'Corporate Pitch Deck' },
  { id: 2, category: 'INVITATIONS', title: 'Wedding Digital Invite' },
  { id: 3, category: 'RESUMES', title: 'Executive Resume Design' },
  { id: 4, category: 'PHOTOS', title: 'Portrait Retouching' },
  { id: 5, category: 'VIDEOS', title: 'Event Highlight Reel' },
  { id: 6, category: 'PRESENTATIONS', title: 'Quarterly Report' },
];

const categories = ['ALL', 'PRESENTATIONS', 'INVITATIONS', 'RESUMES', 'PHOTOS', 'VIDEOS'];

export const CreativeLab = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredWork = activeFilter === 'ALL' 
    ? creativeWork 
    : creativeWork.filter(work => work.category === activeFilter);

  return (
    <section className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
            CREATIVE LAB
          </h2>
          
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase transition-colors rounded-full border ${
                  activeFilter === cat 
                    ? 'bg-primary text-background border-primary' 
                    : 'bg-transparent text-muted border-white/10 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {filteredWork.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWork.map((work) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={work.id}
                className="group relative aspect-[4/5] bg-surfaceLight rounded-2xl overflow-hidden cursor-pointer border border-white/5"
              >
                {/* Placeholder empty state for the actual image */}
                <div className="absolute inset-0 flex items-center justify-center text-white/5 font-display text-4xl font-bold p-8 text-center group-hover:scale-105 transition-transform duration-700">
                  {work.category}
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span className="text-accent-blue text-xs font-bold tracking-widest uppercase mb-2 block transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {work.category}
                  </span>
                  <h3 className="text-xl font-display font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {work.title}
                  </h3>
                  
                  {work.category === 'VIDEOS' && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-110">
                      <Play fill="currentColor" size={20} className="ml-1" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="py-24 text-center glass-card rounded-2xl">
            <h3 className="text-2xl font-display font-bold text-muted mb-2">MORE CREATIVE WORK COMING SOON</h3>
            <p className="text-muted/60">Check back later for updates to this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};
