import { useEffect, useState } from 'react';

interface PixelCharacterProps {
  x: number;
  y: number;
  direction: 'up' | 'down' | 'left' | 'right';
  isMoving: boolean;
}

const PixelCharacter = ({ x, y, direction, isMoving }: PixelCharacterProps) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isMoving) {
      setFrame(0);
      return;
    }

    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 4);
    }, 150);

    return () => clearInterval(interval);
  }, [isMoving]);

  // Direction-based character appearance
  const getCharacterStyle = () => {
    const baseStyle = "absolute transition-all duration-150 ease-linear";
    return baseStyle;
  };

  // Pixel art character using CSS
  const renderPixelCharacter = () => {
    const bodyColor = "bg-primary";
    const skinColor = "bg-neon-yellow";
    const hairColor = "bg-secondary";
    
    const bobOffset = isMoving ? (frame % 2 === 0 ? -2 : 0) : 0;

    return (
      <div 
        className={`relative ${isMoving ? '' : ''}`}
        style={{ transform: `translateY(${bobOffset}px)` }}
      >
        {/* Character body - 32x32 pixel representation */}
        <div className="w-8 h-8 relative">
          {/* Hair */}
          <div className={`absolute top-0 left-1 w-6 h-2 ${hairColor} rounded-t-sm`} />
          
          {/* Head */}
          <div className={`absolute top-1 left-1 w-6 h-4 ${skinColor}`}>
            {/* Eyes */}
            <div className="absolute top-1 left-1 w-1 h-1 bg-background" />
            <div className="absolute top-1 right-1 w-1 h-1 bg-background" />
            {/* Mouth */}
            <div className="absolute bottom-1 left-2 w-2 h-0.5 bg-background" />
          </div>
          
          {/* Body */}
          <div className={`absolute top-5 left-1 w-6 h-4 ${bodyColor}`}>
            {/* Shirt detail */}
            <div className="absolute top-1 left-2 w-2 h-1 bg-primary-foreground opacity-30" />
          </div>
          
          {/* Legs */}
          <div className="absolute bottom-0 left-1 w-6 h-2 flex gap-1">
            <div 
              className={`w-2 h-2 bg-accent ${isMoving && frame % 2 === 0 ? 'translate-y-[-1px]' : ''}`}
              style={{ transition: 'transform 0.1s' }}
            />
            <div className="w-1" />
            <div 
              className={`w-2 h-2 bg-accent ${isMoving && frame % 2 === 1 ? 'translate-y-[-1px]' : ''}`}
              style={{ transition: 'transform 0.1s' }}
            />
          </div>

          {/* Direction indicator (small arrow) */}
          <div 
            className={`absolute w-2 h-2 border-primary ${
              direction === 'up' ? '-top-2 left-3 border-b-4 border-l-2 border-r-2 border-l-transparent border-r-transparent border-t-0' :
              direction === 'down' ? '-bottom-2 left-3 border-t-4 border-l-2 border-r-2 border-l-transparent border-r-transparent border-b-0' :
              direction === 'left' ? 'top-3 -left-2 border-r-4 border-t-2 border-b-2 border-t-transparent border-b-transparent border-l-0' :
              'top-3 -right-2 border-l-4 border-t-2 border-b-2 border-t-transparent border-b-transparent border-r-0'
            }`}
          />
        </div>
      </div>
    );
  };

  return (
    <div
      className={getCharacterStyle()}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        zIndex: 50,
      }}
    >
      {renderPixelCharacter()}
      
      {/* Character shadow */}
      <div 
        className="absolute -bottom-1 left-1 w-6 h-2 bg-background/50 rounded-full"
        style={{ filter: 'blur(2px)' }}
      />
    </div>
  );
};

export default PixelCharacter;
