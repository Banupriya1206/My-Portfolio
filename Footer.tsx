import { socialLinks } from '../data/socialLinks';

export const Footer = () => {
  return (
    <footer className="bg-surfaceLight py-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-display font-bold text-lg tracking-widest text-primary">BANUPRIYA</h3>
          <p className="text-muted text-sm mt-1">Freelancer • Digital Creator</p>
        </div>
        
        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary transition-colors text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <div className="text-muted text-sm text-center md:text-right">
          <p>© {new Date().getFullYear()} Banupriya.</p>
          <p className="mt-1 opacity-60">Built with curiosity & creativity.</p>
        </div>
      </div>
    </footer>
  );
};
