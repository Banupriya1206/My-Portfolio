import { motion } from 'framer-motion';
import { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', service: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-accent-purple/5 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-accent-blue font-bold tracking-widest text-sm uppercase mb-4 block">
              FREELANCE AVAILABILITY
            </span>
            <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-6">
              HAVE SOMETHING IN MIND?
            </h2>
            <p className="text-xl text-muted leading-relaxed max-w-md mb-12">
              Let's turn your idea into something polished, useful and real. Whether it's a web application, a premium portfolio, or creative design work.
            </p>

            <div className="p-8 glass-card rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-transparent opacity-30" />
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold mb-4">THE FULL PROFILE</h3>
                <p className="text-muted mb-8 text-sm">
                  Want to see my complete professional background, education, and detailed technical skills?
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#" className="inline-flex items-center justify-center px-6 py-3 bg-white/5 border border-white/10 text-primary font-semibold text-sm tracking-wide hover:bg-white/10 transition-all hover:border-white/20">
                    VIEW RESUME
                  </a>
                  <a href="#" download className="inline-flex items-center justify-center px-6 py-3 text-muted hover:text-primary transition-colors text-sm font-semibold tracking-wide underline underline-offset-4">
                    DOWNLOAD PDF
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 glass-card p-8 md:p-10 rounded-2xl">
              <div>
                <label htmlFor="name" className="block text-sm font-medium tracking-wide text-primary/80 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent-blue transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium tracking-wide text-primary/80 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent-blue transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium tracking-wide text-primary/80 mb-2">Project / Service Type</label>
                <select 
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent-blue transition-colors appearance-none"
                >
                  <option value="" disabled>Select a service...</option>
                  <option value="web-app">Web Application</option>
                  <option value="portfolio">Portfolio Website</option>
                  <option value="design">Presentation / Invitation Design</option>
                  <option value="resume">ATS Resume Design</option>
                  <option value="editing">Photo / Video Editing</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium tracking-wide text-primary/80 mb-2">Message</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent-blue transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="w-full py-4 bg-primary text-background font-bold tracking-widest text-sm hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed uppercase"
              >
                {status === 'idle' ? 'START A PROJECT' : status === 'submitting' ? 'SENDING...' : 'MESSAGE SENT'}
              </button>
              
              {status === 'success' && (
                <p className="text-green-400 text-sm text-center mt-4">
                  Thank you! I'll get back to you soon.
                </p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
