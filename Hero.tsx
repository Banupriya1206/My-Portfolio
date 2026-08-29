import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-start order-2 lg:order-1 mt-12 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6"
          >
            <span className="text-sm font-semibold tracking-[0.2em] text-accent-blue uppercase">
              {profile.name}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[1.1] tracking-tight mb-6"
          >
            {profile.role.split(' & ').map((part, index) => (
              <span key={index} className="block">
                {part} {index === 0 && <span className="text-accent-purple">&</span>}
              </span>
            ))}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-muted max-w-xl mb-4 font-light"
          >
            {profile.headline}
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-sm md:text-base font-medium tracking-widest text-primary/60 mb-12 uppercase"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          >
            <a href="#work" className="group relative inline-flex items-center justify-center px-8 py-4 bg-primary text-background font-semibold text-sm tracking-wide overflow-hidden transition-transform hover:scale-[1.02]">
              <span className="relative z-10 flex items-center gap-2">
                EXPLORE MY WORK
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="#contact" className="group inline-flex items-center justify-center px-8 py-4 bg-white/5 border border-white/10 text-primary font-semibold text-sm tracking-wide hover:bg-white/10 transition-all hover:border-white/20">
              START A PROJECT
            </a>
          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[550px] group">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/20 to-accent-purple/20 rounded-3xl lg:rounded-[3rem] -rotate-6 group-hover:-rotate-3 transition-transform duration-700 blur-xl opacity-50" />
            <div className="absolute inset-0 border border-white/10 rounded-3xl lg:rounded-[3rem] rotate-3 group-hover:rotate-1 transition-transform duration-700 z-0 bg-surface/50" />
            <div className="relative z-10 w-full h-full rounded-3xl lg:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-surface group-hover:border-white/20 transition-colors duration-700">
              <img 
                src="/profile/banupriya-profile.jpeg" 
                alt="Banupriya — Digital Creator and Freelancer" 
                className="w-full h-full object-cover object-[center_top] filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
