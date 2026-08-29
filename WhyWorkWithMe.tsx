import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export const WhyWorkWithMe = () => {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row gap-8 justify-between items-end"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
              WHY WORK WITH ME
            </h2>
            <p className="text-muted text-lg max-w-xl">
              Principles and capabilities that drive my approach to every project.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-16">
          {profile.whyWorkWithMe.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="flex gap-4 items-start">
                <span className="text-sm font-display font-bold text-accent-blue/50 tracking-widest mt-1">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:text-accent-blue transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
