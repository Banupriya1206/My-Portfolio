import { motion } from 'framer-motion';
import { journey } from '../data/journey';

export const Journey = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
            BEYOND THE SCREEN
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            A journey of continuous learning, professional growth, and personal ambition.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {journey.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative pl-12 md:pl-24 py-8 group"
            >
              {/* Timeline Line */}
              {index !== journey.length - 1 && (
                <div className="absolute left-[23px] md:left-[47px] top-16 bottom-[-32px] w-[1px] bg-white/10 group-hover:bg-accent-blue/50 transition-colors duration-500" />
              )}
              
              {/* Timeline Node */}
              <div className="absolute left-[16px] md:left-[40px] top-10 w-4 h-4 rounded-full bg-surface border-2 border-white/20 group-hover:border-accent-blue group-hover:bg-accent-blue/20 transition-all duration-500 z-10" />

              <div className="glass-card p-8 rounded-2xl group-hover:-translate-y-1 transition-transform duration-500">
                <span className="text-accent-purple font-display font-bold text-xl md:text-2xl opacity-50 absolute -top-4 -right-4 blur-sm select-none">
                  {item.phase}
                </span>
                <span className="text-accent-purple font-display font-bold text-sm tracking-widest uppercase mb-2 block">
                  PHASE {item.phase}
                </span>
                <h3 className="text-2xl font-display font-bold mb-4 text-primary group-hover:text-accent-blue transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
