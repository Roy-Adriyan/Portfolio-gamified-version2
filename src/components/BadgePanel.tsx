import { Badge } from '@/data/resumeData';

interface BadgePanelProps {
  badges: Badge[];
  isOpen: boolean;
  onClose: () => void;
}

const BadgePanel = ({ badges, isOpen, onClose }: BadgePanelProps) => {
  const unlockedCount = badges.filter(b => b.unlocked).length;
  const totalCount = badges.length;

  if (!isOpen) return null;

  return (
    <div 
      className="fixed top-4 right-4 z-50 w-72 bg-card border-4 border-primary animate-fade-in-up"
      style={{
        boxShadow: '8px 8px 0 0 hsl(var(--border))',
      }}
    >
      {/* Header */}
      <div className="bg-primary/20 p-3 border-b-2 border-primary flex items-center justify-between">
        <h3 className="font-pixel text-xs text-primary flex items-center gap-2">
          <span>🏆</span> Achievements
        </h3>
        <button
          onClick={onClose}
          className="text-primary hover:text-secondary transition-colors font-pixel text-xs"
        >
          ✕
        </button>
      </div>

      {/* Progress */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="font-pixel text-[8px] text-muted-foreground">Progress</span>
          <span className="font-pixel text-[10px] text-primary">
            {unlockedCount}/{totalCount}
          </span>
        </div>
        <div className="w-full h-3 bg-muted border border-border">
          <div 
            className="h-full bg-accent transition-all duration-500"
            style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Badges Grid */}
      <div className="p-3 max-h-64 overflow-y-auto">
        <div className="grid grid-cols-3 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`
                relative p-2 border-2 text-center transition-all duration-300
                ${badge.unlocked 
                  ? 'border-accent bg-accent/10 badge-shine' 
                  : 'border-muted bg-muted/20 grayscale opacity-50'
                }
              `}
            >
              <div className="text-2xl mb-1">{badge.icon}</div>
              <p className="font-pixel text-[6px] text-foreground truncate">
                {badge.name}
              </p>
              
              {/* Lock overlay for locked badges */}
              {!badge.unlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                  <span className="text-lg">🔒</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Hint */}
      <div className="p-2 bg-muted/30 border-t border-border">
        <p className="font-pixel text-[6px] text-muted-foreground text-center">
          Explore all zones to unlock badges!
        </p>
      </div>
    </div>
  );
};

export default BadgePanel;
