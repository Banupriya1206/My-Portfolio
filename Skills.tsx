import { motion } from 'framer-motion';
import { skills } from '../data/skills';

export const Skills = () => {
  return (
    <section className="py-24 md:py-32 bg-surfaceLight border-y border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
            SKILLS & TECHNOLOGY
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            A versatile toolkit spanning development, design, and data analysis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group"
            >
              <h3 className="text-accent-blue font-bold tracking-widest text-sm uppercase mb-6 group-hover:text-accent-purple transition-colors">
                {skillGroup.category}
              </h3>
              
              <ul className="space-y-4 w-full">
                {skillGroup.items.map((item) => (
                  <li 
                    key={item}
                    className="text-primary/90 font-medium tracking-wide py-2 border-b border-white/5 last:border-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
