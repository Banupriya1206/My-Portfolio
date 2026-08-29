import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="sticky top-32"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
              {profile.about.title}
            </h2>
            <p className="text-lg md:text-xl text-muted leading-relaxed font-light">
              {profile.about.description}
            </p>
          </motion.div>

          {/* Right Column (Currently) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="flex items-center gap-3 mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-purple opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-purple"></span>
              </span>
              <h3 className="font-display font-semibold tracking-widest text-sm uppercase text-primary/80">CURRENTLY</h3>
            </div>

            <ul className="space-y-6">
              {profile.currently.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                  className="flex items-start gap-4 text-muted hover:text-primary transition-colors"
                >
                  <span className="text-accent-blue/50 mt-1.5">•</span>
                  <span className="text-base md:text-lg">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
