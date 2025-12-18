import { skills } from '@/data/resumeData';

const categoryIcons: Record<string, string> = {
  Languages: '💻',
  'Developer Tools': '🔧',
  'Data Science & ML': '🤖',
};

const categoryColors: Record<string, string> = {
  Languages: 'primary',
  'Developer Tools': 'secondary',
  'Data Science & ML': 'accent',
};

const SkillsModal = () => {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground text-center mb-6">
        Skills acquired throughout the adventure. Each represents countless hours of training!
      </p>

      <div className="grid gap-6">
        {skills.map((skillCategory) => {
          const color = categoryColors[skillCategory.category] || 'primary';
          const icon = categoryIcons[skillCategory.category] || '⭐';

          return (
            <div 
              key={skillCategory.category}
              className={`bg-muted/20 p-4 border-2 border-${color === 'neon-yellow' ? 'neon-yellow' : color}`}
            >
              <h4 className={`font-pixel text-xs text-${color === 'neon-yellow' ? 'neon-yellow' : color} mb-4 flex items-center gap-2`}>
                <span>{icon}</span>
                {skillCategory.category}
              </h4>
              
              <div className="flex flex-wrap gap-2">
                {skillCategory.items.map((skill, idx) => (
                  <div
                    key={skill}
                    className="group relative"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div 
                      className={`
                        px-3 py-2 bg-card border-2 
                        ${color === 'primary' ? 'border-primary hover:bg-primary/20' : ''}
                        ${color === 'secondary' ? 'border-secondary hover:bg-secondary/20' : ''}
                        ${color === 'accent' ? 'border-accent hover:bg-accent/20' : ''}
                        ${color === 'neon-yellow' ? 'border-neon-yellow hover:bg-neon-yellow/20' : ''}
                        transition-all duration-200 cursor-default
                        hover:scale-105 hover:-translate-y-1
                      `}
                      style={{
                        boxShadow: '2px 2px 0 0 hsl(var(--border))',
                      }}
                    >
                      <span className="font-pixel text-[8px] text-foreground">
                        {skill}
                      </span>
                    </div>
                    
                    {/* Skill level indicator */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-[6px] text-accent-foreground font-bold">
                        {Math.floor(Math.random() * 3) + 3}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Skill Legend */}
      <div className="mt-6 p-3 bg-muted/30 border border-border">
        <p className="font-pixel text-[8px] text-muted-foreground text-center">
          💡 Skill levels: 3 = Proficient | 4 = Advanced | 5 = Expert
        </p>
      </div>
    </div>
  );
};

export default SkillsModal;
