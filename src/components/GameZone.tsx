import { ReactNode } from 'react';

interface GameZoneProps {
  id: string;
  label: string;
  icon: string;
  color: 'primary' | 'secondary' | 'accent' | 'yellow' | 'orange' | 'pink';
  x: number;
  y: number;
  width: number;
  height: number;
  isActive: boolean;
  onClick: () => void;
  children?: ReactNode;
}

const colorClasses = {
  primary: {
    bg: 'bg-primary/20',
    border: 'border-primary',
    glow: 'shadow-[0_0_20px_hsl(var(--primary))]',
    text: 'text-primary',
  },
  secondary: {
    bg: 'bg-secondary/20',
    border: 'border-secondary',
    glow: 'shadow-[0_0_20px_hsl(var(--secondary))]',
    text: 'text-secondary',
  },
  accent: {
    bg: 'bg-accent/20',
    border: 'border-accent',
    glow: 'shadow-[0_0_20px_hsl(var(--accent))]',
    text: 'text-accent',
  },
  yellow: {
    bg: 'bg-neon-yellow/20',
    border: 'border-neon-yellow',
    glow: 'shadow-[0_0_20px_hsl(var(--neon-yellow))]',
    text: 'text-neon-yellow',
  },
  orange: {
    bg: 'bg-neon-orange/20',
    border: 'border-neon-orange',
    glow: 'shadow-[0_0_20px_hsl(var(--neon-orange))]',
    text: 'text-neon-orange',
  },
  pink: {
    bg: 'bg-neon-pink/20',
    border: 'border-neon-pink',
    glow: 'shadow-[0_0_20px_hsl(var(--neon-pink))]',
    text: 'text-neon-pink',
  },
};

const GameZone = ({ 
  id, 
  label, 
  icon, 
  color, 
  x, 
  y, 
  width, 
  height, 
  isActive, 
  onClick 
}: GameZoneProps) => {
  const colors = colorClasses[color];

  return (
    <button
      id={id}
      onClick={onClick}
      className={`
        absolute cursor-pointer transition-all duration-300
        ${colors.bg} ${colors.border} border-4
        ${isActive ? `${colors.glow} scale-105` : 'hover:scale-102'}
        flex flex-col items-center justify-center gap-2
        group
      `}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
      }}
    >
      {/* Animated icon */}
      <span 
        className={`text-3xl ${isActive ? 'animate-pixel-bounce' : 'group-hover:animate-pixel-bounce'}`}
      >
        {icon}
      </span>
      
      {/* Label */}
      <span 
        className={`
          font-pixel text-[8px] uppercase tracking-wider
          ${colors.text}
          ${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}
        `}
      >
        {label}
      </span>

      {/* Corner decorations */}
      <div className={`absolute top-0 left-0 w-2 h-2 ${colors.border} border-t-2 border-l-2`} />
      <div className={`absolute top-0 right-0 w-2 h-2 ${colors.border} border-t-2 border-r-2`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 ${colors.border} border-b-2 border-l-2`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 ${colors.border} border-b-2 border-r-2`} />

      {/* Pulse effect when active */}
      {isActive && (
        <div 
          className={`absolute inset-0 ${colors.bg} animate-ping opacity-30`}
          style={{ animationDuration: '1.5s' }}
        />
      )}
    </button>
  );
};

export default GameZone;
