import { motion } from 'framer-motion';
import { certificates } from '../data/certificates';
import { Award, ExternalLink } from 'lucide-react';

export const Certifications = () => {
  return (
    <section className="py-24 md:py-32 bg-surfaceLight border-y border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
              CERTIFICATIONS
            </h2>
            <p className="text-muted text-lg max-w-xl">
              Verified professional credentials and continuous learning achievements.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[4/3] bg-surface relative border-b border-white/5 flex items-center justify-center p-8">
                {cert.image ? (
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full border border-white/10 rounded-lg flex flex-col items-center justify-center bg-background/50 group-hover:bg-background transition-colors duration-500 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-transparent opacity-50" />
                    <Award size={48} strokeWidth={1} className="text-accent-blue/40 mb-4" />
                    <span className="text-xs font-display font-semibold tracking-[0.2em] text-muted uppercase text-center px-4">
                      {cert.organization}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-8">
                <span className="text-accent-purple text-xs font-bold tracking-widest uppercase mb-3 block">
                  {cert.date} • {cert.duration}
                </span>
                <h3 className="text-xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-muted text-sm mb-6">
                  {cert.organization}
                </p>
                
                <div className="flex items-center justify-between">
                  {cert.credentialId && (
                    <span className="text-xs font-mono text-muted/60 bg-white/5 px-2 py-1 rounded">
                      ID: {cert.credentialId}
                    </span>
                  )}
                  {cert.link ? (
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-accent-blue hover:text-primary transition-colors inline-flex items-center gap-1 text-sm font-semibold tracking-wide"
                    >
                      VERIFY CERTIFICATE <ExternalLink size={14} />
                    </a>
                  ) : cert.file ? (
                    <a 
                      href={cert.file} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-accent-blue hover:text-primary transition-colors inline-flex items-center gap-1 text-sm font-semibold tracking-wide"
                    >
                      VIEW CERTIFICATE <ExternalLink size={14} />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
