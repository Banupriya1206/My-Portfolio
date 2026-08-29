import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';

export const CaseStudy = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <h1 className="text-4xl font-display font-bold mb-4">Project Not Found</h1>
        <Link to="/" className="text-accent-blue hover:text-primary transition-colors flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  const { content } = project;

  return (
    <article className="pt-32 pb-24 md:pb-32">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <Link to="/#work" className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm font-semibold tracking-wide uppercase mb-12">
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-accent-purple text-sm font-bold tracking-widest uppercase mb-4 block">
            {project.category}
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-8">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-3 mb-12">
            {project.technologies.map(tech => (
              <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-primary/80 tracking-wide">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 mb-16 pb-16 border-b border-white/10">
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-background font-semibold text-sm tracking-wide hover:scale-[1.02] transition-transform gap-2">
                LIVE DEMO <ExternalLink size={16} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:text-accent-blue transition-colors text-sm font-semibold tracking-wide uppercase">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> View Source
              </a>
            )}
          </div>
        </motion.div>

        <div className="space-y-16 md:space-y-24">
          {content.overview && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">Overview</h2>
              <p className="text-lg text-muted leading-relaxed">{content.overview}</p>
            </motion.section>
          )}

          {content.problem && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">The Problem</h2>
              <p className="text-lg text-muted leading-relaxed">{content.problem}</p>
            </motion.section>
          )}

          {content.approach && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">The Approach</h2>
              <p className="text-lg text-muted leading-relaxed">{content.approach}</p>
            </motion.section>
          )}

          {content.solution && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">The Solution</h2>
              <p className="text-lg text-muted leading-relaxed">{content.solution}</p>
            </motion.section>
          )}

          {project.features && project.features.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">Key Features</h2>
              <ul className="space-y-4">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-4 text-lg text-muted">
                    <span className="text-accent-blue/50 mt-1.5">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {project.screenshots && project.screenshots.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary uppercase">Project Screenshots</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.screenshots.map((screenshot, index) => (
                  <div key={index} className="rounded-2xl overflow-hidden border border-white/5 bg-surfaceLight group">
                    <img 
                      src={screenshot} 
                      alt={`${project.title} screenshot ${index + 1}`} 
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {content.contribution && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">My Contribution</h2>
              <p className="text-lg text-muted leading-relaxed">{content.contribution}</p>
            </motion.section>
          )}

          {content.outcome && (
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 md:p-12 glass-card rounded-2xl">
              <h2 className="text-2xl font-display font-bold mb-4 text-primary">Outcome</h2>
              <p className="text-lg text-muted leading-relaxed">{content.outcome}</p>
            </motion.section>
          )}
        </div>
      </div>
    </article>
  );
};
