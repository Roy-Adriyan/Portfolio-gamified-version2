import { useState } from 'react';
import { Keyboard, Mouse, Smartphone, X } from 'lucide-react';

const ControlsHint = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-4 left-4 z-50 bg-card border-4 border-primary p-4 max-w-xs animate-fade-in-up"
      style={{
        boxShadow: '4px 4px 0 0 hsl(var(--border))',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-pixel text-[10px] text-primary flex items-center gap-2">
          <span>🎮</span> Controls
        </h4>
        <button
          onClick={() => setIsVisible(false)}
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3 text-[8px]">
        {/* Keyboard */}
        <div className="flex items-center gap-3">
          <Keyboard className="w-4 h-4 text-accent" />
          <div>
            <p className="font-pixel text-foreground">WASD / Arrows</p>
            <p className="text-muted-foreground">Move character</p>
          </div>
        </div>

        {/* Mouse */}
        <div className="flex items-center gap-3">
          <Mouse className="w-4 h-4 text-secondary" />
          <div>
            <p className="font-pixel text-foreground">Click zones</p>
            <p className="text-muted-foreground">Open sections</p>
          </div>
        </div>

        {/* Touch */}
        <div className="flex items-center gap-3">
          <Smartphone className="w-4 h-4 text-neon-yellow" />
          <div>
            <p className="font-pixel text-foreground">Tap to move</p>
            <p className="text-muted-foreground">Touch navigation</p>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <p className="font-pixel text-[6px] text-muted-foreground">
          💡 Walk to a zone and press ENTER to open it
        </p>
      </div>
    </div>
  );
};

export default ControlsHint;
