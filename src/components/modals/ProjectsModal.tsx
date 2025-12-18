import { projects } from '@/data/resumeData';
import { ExternalLink, Github, FileText } from 'lucide-react';

const ProjectsModal = () => {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground text-center mb-6">
        Completed quests and legendary achievements. Click to learn more about each adventure!
      </p>

      <div className="grid gap-4">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className="group bg-muted/20 border-2 border-primary hover:border-secondary transition-all duration-300"
            style={{
              boxShadow: '4px 4px 0 0 hsl(var(--border))',
            }}
          >
            {/* Project Header */}
            <div className="bg-primary/10 p-3 border-b-2 border-primary group-hover:bg-secondary/10 group-hover:border-secondary transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-pixel text-xs text-primary group-hover:text-secondary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {project.role}
                  </p>
                </div>
                <span className="text-xl">
                  {idx === 0 ? '🌿' : '🛒'}
                </span>
              </div>
            </div>

            {/* Project Content */}
            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-4">
                {project.summary}
              </p>

              {/* Tech Stack */}
              <div className="mb-4">
                <p className="font-pixel text-[8px] text-accent mb-2">TECH STACK:</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-accent/20 border border-accent text-[8px] font-pixel text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 bg-card border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-colors font-pixel text-[8px]"
                    >
                      {link.label.toLowerCase().includes('github') ? (
                        <Github className="w-3 h-3" />
                      ) : link.label.toLowerCase().includes('demo') || link.label.toLowerCase().includes('live') ? (
                        <ExternalLink className="w-3 h-3" />
                      ) : (
                        <FileText className="w-3 h-3" />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* XP Badge */}
            <div className="absolute -top-2 -right-2 bg-neon-yellow text-background px-2 py-1 font-pixel text-[8px] transform rotate-12">
              +{(idx + 1) * 250} XP
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsModal;
