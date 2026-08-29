import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { ArrowRight, ExternalLink } from 'lucide-react';

export const SelectedWork = () => {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 flex justify-between items-end"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
            SELECTED WORK
          </h2>
        </motion.div>

        <div className="flex flex-col gap-12 md:gap-24">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group relative flex flex-col lg:flex-row gap-8 md:gap-12 items-center"
            >
              {/* Project Image Area */}
              <div className="w-full lg:w-3/5 aspect-video bg-surfaceLight rounded-2xl overflow-hidden border border-white/5 relative">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-surfaceLight group-hover:bg-surface transition-colors duration-500">
                    <div className="text-accent-blue/20 mb-4">
                      <ExternalLink size={48} strokeWidth={1} />
                    </div>
                    <span className="text-sm font-medium tracking-widest text-muted uppercase">Project Preview</span>
                  </div>
                )}
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Project Info Area */}
              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <span className="text-accent-purple text-sm font-bold tracking-widest uppercase mb-4 block">
                  {project.category}
                </span>
                
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted text-lg leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-10">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-primary/70 tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6 mt-auto">
                  {project.liveDemo ? (
                    <a 
                      href={project.liveDemo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-background font-semibold text-sm tracking-wide hover:scale-105 transition-transform"
                    >
                      LIVE DEMO <ExternalLink size={16} />
                    </a>
                  ) : null}
                  
                  {project.github ? (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm font-medium tracking-wide uppercase"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> GitHub
                    </a>
                  ) : null}

                  {project.hasCaseStudy && (
                    <a 
                      href={`/work/${project.id}`} 
                      className="inline-flex items-center gap-2 text-muted hover:text-accent-blue transition-colors text-sm font-medium tracking-wide uppercase ml-auto"
                    >
                      Case Study <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
