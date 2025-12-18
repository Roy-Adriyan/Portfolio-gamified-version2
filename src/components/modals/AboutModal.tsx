import { personalInfo, experience, education } from '@/data/resumeData';
import { Github, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

const AboutModal = () => {
  return (
    <div className="space-y-6">
      {/* Hero section */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-4 bg-primary/20 border-4 border-primary flex items-center justify-center">
          <span className="text-4xl">👤</span>
        </div>
        <h3 className="font-pixel text-lg text-primary neon-glow-cyan mb-2">
          {personalInfo.name}
        </h3>
        <p className="font-pixel text-xs text-secondary mb-4">
          {personalInfo.title}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {personalInfo.summary}
        </p>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap justify-center gap-4 text-xs">
        <div className="flex items-center gap-2 text-accent">
          <Mail className="w-4 h-4" />
          <span>{personalInfo.email}</span>
        </div>
        {personalInfo.phone && (
          <div className="flex items-center gap-2 text-secondary">
            <Phone className="w-4 h-4" />
            <span>{personalInfo.phone}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-neon-yellow">
          <MapPin className="w-4 h-4" />
          <span>{personalInfo.location}</span>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-4">
        <a 
          href={personalInfo.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn p-3 hover:text-accent transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>
        <a 
          href={personalInfo.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn p-3 hover:text-primary transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mt-8">
          <h4 className="font-pixel text-xs text-accent mb-4 flex items-center gap-2">
            <span>💼</span> Experience
          </h4>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div 
                key={exp.id}
                className="bg-muted/30 p-4 border-l-4 border-accent"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h5 className="font-pixel text-xs text-primary">{exp.role}</h5>
                    <p className="text-sm text-secondary">{exp.company}</p>
                  </div>
                  <span className="font-pixel text-[8px] text-muted-foreground">
                    {exp.duration}
                  </span>
                </div>
                <ul className="space-y-1">
                  {exp.highlights.map((highlight, idx) => (
                    <li 
                      key={idx}
                      className="text-xs text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-accent">▸</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      <div className="mt-8">
        <h4 className="font-pixel text-xs text-neon-yellow mb-4 flex items-center gap-2">
          <span>🎓</span> Education
        </h4>
        <div className="space-y-3">
          {education.map((edu, idx) => (
            <div 
              key={idx}
              className="bg-muted/30 p-4 border-l-4 border-neon-yellow"
            >
              <h5 className="font-pixel text-xs text-primary">{edu.degree}</h5>
              <p className="text-sm text-secondary">{edu.institution}</p>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-muted-foreground">{edu.details}</span>
                <span className="font-pixel text-[8px] text-muted-foreground">{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
