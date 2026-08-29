import { motion } from 'framer-motion';
import { ExternalLink, Download, FileText } from 'lucide-react';

export const ResumeSection = () => {
  return (
    <section id="resume" className="py-24 md:py-32 relative bg-surface border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="mb-8 inline-flex items-center justify-center p-6 bg-white/5 rounded-full text-accent-blue border border-white/10">
            <FileText size={40} strokeWidth={1} />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6">
            THE FULL PROFILE
          </h2>
          
          <p className="text-xl text-muted leading-relaxed mb-12 max-w-2xl mx-auto">
            View or download Banupriya's complete professional resume to explore my full background, experience, and qualifications.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="/resume/Banupriya.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-background font-bold text-sm tracking-widest hover:scale-[1.02] transition-transform uppercase rounded-sm"
            >
              VIEW RESUME <ExternalLink size={16} />
            </a>
            <a 
              href="/resume/Banupriya.pdf" 
              download="Banupriya_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-primary font-bold text-sm tracking-widest hover:bg-white/10 hover:border-white/20 transition-all uppercase rounded-sm"
            >
              DOWNLOAD RESUME <Download size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
