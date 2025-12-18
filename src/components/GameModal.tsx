import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: string;
  color: 'primary' | 'secondary' | 'accent' | 'yellow' | 'orange' | 'pink';
  children: ReactNode;
}

const colorClasses = {
  primary: {
    border: 'border-primary',
    title: 'text-primary neon-glow-cyan',
    bg: 'bg-primary/10',
  },
  secondary: {
    border: 'border-secondary',
    title: 'text-secondary neon-glow-pink',
    bg: 'bg-secondary/10',
  },
  accent: {
    border: 'border-accent',
    title: 'text-accent neon-glow-green',
    bg: 'bg-accent/10',
  },
  yellow: {
    border: 'border-neon-yellow',
    title: 'text-neon-yellow',
    bg: 'bg-neon-yellow/10',
  },
  orange: {
    border: 'border-neon-orange',
    title: 'text-neon-orange',
    bg: 'bg-neon-orange/10',
  },
  pink: {
    border: 'border-neon-pink',
    title: 'text-neon-pink',
    bg: 'bg-neon-pink/10',
  },
};

const GameModal = ({ isOpen, onClose, title, icon, color, children }: GameModalProps) => {
  const colors = colorClasses[color];

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
      
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          relative w-full max-w-2xl max-h-[80vh] overflow-hidden
          bg-card ${colors.border} border-4
          animate-fade-in-up
        `}
        style={{
          boxShadow: `
            8px 8px 0 0 hsl(var(--border)),
            inset 0 0 30px rgba(0,0,0,0.3)
          `,
        }}
      >
        {/* Header */}
        <div className={`${colors.bg} border-b-4 ${colors.border} p-4 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <h2 className={`font-pixel text-sm ${colors.title}`}>{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="pixel-btn p-2 hover:bg-destructive/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-primary" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh] custom-scrollbar">
          {children}
        </div>

        {/* Footer decoration */}
        <div className={`h-2 ${colors.bg}`} />

        {/* Corner pixels */}
        <div className="absolute top-0 left-0 w-4 h-4 bg-card" />
        <div className="absolute top-0 right-0 w-4 h-4 bg-card" />
        <div className="absolute bottom-0 left-0 w-4 h-4 bg-card" />
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-card" />
      </div>
    </div>
  );
};

export default GameModal;
