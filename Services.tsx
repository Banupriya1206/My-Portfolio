import { motion } from 'framer-motion';
import { services } from '../data/services';
import { useState } from 'react';

export const Services = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-surfaceLight border-y border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
            WHAT I CAN CREATE
          </h2>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isHovered = hoveredId === service.id;

            return (
              <motion.div
                key={service.id}
                variants={item}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="glass-card p-6 md:p-8 rounded-2xl relative group overflow-hidden cursor-pointer h-full flex flex-col"
              >
                {/* Background glow on hover */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-12">
                    <span className="text-sm font-display font-bold text-accent-blue tracking-widest">
                      {service.id}
                    </span>
                    <Icon 
                      size={24} 
                      className="text-muted group-hover:text-primary transition-colors duration-300" 
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="text-xl font-display font-bold mb-4 group-hover:text-accent-blue transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted text-sm leading-relaxed mb-8 flex-grow">
                    {isHovered ? service.details : service.description}
                  </p>


                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
