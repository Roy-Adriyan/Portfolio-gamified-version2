import { Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '@/data/resumeData';

const ContactModal = () => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto mb-4 bg-neon-pink/20 border-4 border-neon-pink flex items-center justify-center">
          <span className="text-3xl">💌</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Ready to connect? Reach out through any of the channels below!
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="space-y-4">
        {/* Email */}
        <a
          href={`mailto:${personalInfo.email}`}
          className="flex items-center gap-4 p-4 bg-primary/10 border-2 border-primary hover:bg-primary/20 transition-colors group"
          style={{ boxShadow: '4px 4px 0 0 hsl(var(--border))' }}
        >
          <div className="w-12 h-12 bg-primary/20 border-2 border-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-pixel text-[10px] text-primary mb-1">EMAIL</p>
            <p className="text-sm text-foreground">{personalInfo.email}</p>
          </div>
        </a>

        {/* Phone */}
        <a
          href={`tel:${personalInfo.phone}`}
          className="flex items-center gap-4 p-4 bg-secondary/10 border-2 border-secondary hover:bg-secondary/20 transition-colors group"
          style={{ boxShadow: '4px 4px 0 0 hsl(var(--border))' }}
        >
          <div className="w-12 h-12 bg-secondary/20 border-2 border-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Phone className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="font-pixel text-[10px] text-secondary mb-1">PHONE</p>
            <p className="text-sm text-foreground">{personalInfo.phone}</p>
          </div>
        </a>

        {/* Location */}
        <div
          className="flex items-center gap-4 p-4 bg-neon-yellow/10 border-2 border-neon-yellow"
          style={{ boxShadow: '4px 4px 0 0 hsl(var(--border))' }}
        >
          <div className="w-12 h-12 bg-neon-yellow/20 border-2 border-neon-yellow flex items-center justify-center">
            <MapPin className="w-6 h-6 text-neon-yellow" />
          </div>
          <div>
            <p className="font-pixel text-[10px] text-neon-yellow mb-1">LOCATION</p>
            <p className="text-sm text-foreground">{personalInfo.location}</p>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="pt-4 border-t border-border">
        <p className="font-pixel text-[10px] text-muted-foreground text-center mb-4">CONNECT ON</p>
        <div className="flex justify-center gap-4">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-3 bg-card border-2 border-accent hover:bg-accent hover:text-accent-foreground transition-colors"
            style={{ boxShadow: '3px 3px 0 0 hsl(var(--border))' }}
          >
            <Github className="w-5 h-5" />
            <span className="font-pixel text-[8px]">GITHUB</span>
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-3 bg-card border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            style={{ boxShadow: '3px 3px 0 0 hsl(var(--border))' }}
          >
            <Linkedin className="w-5 h-5" />
            <span className="font-pixel text-[8px]">LINKEDIN</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
