import { useState, useEffect, useCallback, useRef } from 'react';
import PixelCharacter from './PixelCharacter';
import GameZone from './GameZone';
import GameModal from './GameModal';
import BadgePanel from './BadgePanel';
import ControlsHint from './ControlsHint';
import AboutModal from './modals/AboutModal';
import SkillsModal from './modals/SkillsModal';
import ProjectsModal from './modals/ProjectsModal';
import CertificationsModal from './modals/CertificationsModal';
import ContactModal from './modals/ContactModal';
import { badges as initialBadges, personalInfo } from '@/data/resumeData';
import { toast } from 'sonner';
import { Trophy } from 'lucide-react';

type Direction = 'up' | 'down' | 'left' | 'right';
type ZoneType = 'about' | 'skills' | 'projects' | 'certifications' | 'contact' | null;

interface Zone {
  id: ZoneType;
  label: string;
  icon: string;
  color: 'primary' | 'secondary' | 'accent' | 'yellow' | 'orange' | 'pink';
  x: number;
  y: number;
  width: number;
  height: number;
}

const CHAR_SIZE = 32;
const MOVE_SPEED = 8;

const GameWorld = () => {
  const worldRef = useRef<HTMLDivElement>(null);
  const [worldSize, setWorldSize] = useState({ width: 800, height: 600 });
  const [charPos, setCharPos] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState<Direction>('down');
  const [isMoving, setIsMoving] = useState(false);
  const [activeZone, setActiveZone] = useState<ZoneType>(null);
  const [openModal, setOpenModal] = useState<ZoneType>(null);
  const [badges, setBadges] = useState(initialBadges);
  const [showBadges, setShowBadges] = useState(false);
  const [visitedZones, setVisitedZones] = useState<Set<string>>(new Set(['explorer']));

  // Calculate zones based on world size
  const zones: Zone[] = [
    {
      id: 'about',
      label: 'About',
      icon: '👤',
      color: 'primary',
      x: worldSize.width * 0.1,
      y: worldSize.height * 0.15,
      width: 100,
      height: 100,
    },
    {
      id: 'skills',
      label: 'Skills',
      icon: '⚔️',
      color: 'secondary',
      x: worldSize.width * 0.7,
      y: worldSize.height * 0.15,
      width: 100,
      height: 100,
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: '🏆',
      color: 'accent',
      x: worldSize.width * 0.1,
      y: worldSize.height * 0.6,
      width: 100,
      height: 100,
    },
    {
      id: 'certifications',
      label: 'Certs',
      icon: '📜',
      color: 'orange',
      x: worldSize.width * 0.7,
      y: worldSize.height * 0.6,
      width: 100,
      height: 100,
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: '💌',
      color: 'pink',
      x: worldSize.width * 0.4,
      y: worldSize.height * 0.75,
      width: 100,
      height: 100,
    },
  ];

  // Initialize world size and character position
  useEffect(() => {
    const updateSize = () => {
      if (worldRef.current) {
        const rect = worldRef.current.getBoundingClientRect();
        setWorldSize({ width: rect.width, height: rect.height });
        setCharPos({ x: rect.width / 2 - CHAR_SIZE / 2, y: rect.height / 2 - CHAR_SIZE / 2 });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Check collision with zones
  const checkZoneCollision = useCallback((x: number, y: number) => {
    for (const zone of zones) {
      const charCenterX = x + CHAR_SIZE / 2;
      const charCenterY = y + CHAR_SIZE / 2;
      
      if (
        charCenterX >= zone.x &&
        charCenterX <= zone.x + zone.width &&
        charCenterY >= zone.y &&
        charCenterY <= zone.y + zone.height
      ) {
        return zone.id;
      }
    }
    return null;
  }, [zones]);

  // Handle zone discovery and badge unlock
  const handleZoneVisit = useCallback((zoneId: ZoneType) => {
    if (zoneId && !visitedZones.has(zoneId)) {
      setVisitedZones(prev => new Set([...prev, zoneId]));
      
      // Unlock corresponding badge
      const badgeMap: Record<string, string> = {
        'skills': 'badge-skills',
        'projects': 'badge-projects',
        'certifications': 'badge-certs',
        'contact': 'badge-contact',
      };

      const badgeId = badgeMap[zoneId];
      if (badgeId) {
        setBadges(prev => prev.map(b => 
          b.id === badgeId ? { ...b, unlocked: true } : b
        ));
        
        const badge = badges.find(b => b.id === badgeId);
        if (badge) {
          toast.success(`Badge Unlocked: ${badge.name}!`, {
            description: badge.description,
            icon: badge.icon,
          });
        }
      }

      // Check for completionist badge
      const allZonesVisited = ['about', 'skills', 'projects', 'certifications', 'contact']
        .every(z => visitedZones.has(z) || z === zoneId);
      
      if (allZonesVisited) {
        setBadges(prev => prev.map(b => 
          b.id === 'badge-completionist' ? { ...b, unlocked: true } : b
        ));
        toast.success('🎉 COMPLETIONIST BADGE UNLOCKED!', {
          description: 'You visited all zones!',
        });
      }
    }
  }, [visitedZones, badges]);

  // Movement handler
  const moveCharacter = useCallback((dx: number, dy: number, dir: Direction) => {
    if (openModal) return;
    
    setDirection(dir);
    setIsMoving(true);

    setCharPos(prev => {
      const newX = Math.max(0, Math.min(worldSize.width - CHAR_SIZE, prev.x + dx));
      const newY = Math.max(0, Math.min(worldSize.height - CHAR_SIZE, prev.y + dy));
      
      const zone = checkZoneCollision(newX, newY);
      setActiveZone(zone);
      handleZoneVisit(zone);
      
      return { x: newX, y: newY };
    });
  }, [worldSize, openModal, checkZoneCollision, handleZoneVisit]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (openModal && e.key !== 'Escape') return;
      
      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          moveCharacter(0, -MOVE_SPEED, 'up');
          break;
        case 's':
        case 'arrowdown':
          moveCharacter(0, MOVE_SPEED, 'down');
          break;
        case 'a':
        case 'arrowleft':
          moveCharacter(-MOVE_SPEED, 0, 'left');
          break;
        case 'd':
        case 'arrowright':
          moveCharacter(MOVE_SPEED, 0, 'right');
          break;
        case 'enter':
        case ' ':
          if (activeZone) {
            setOpenModal(activeZone);
          }
          break;
      }
    };

    const handleKeyUp = () => {
      setIsMoving(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [moveCharacter, activeZone, openModal]);

  // Click to move
  const handleWorldClick = (e: React.MouseEvent) => {
    if (openModal) return;
    
    const rect = worldRef.current?.getBoundingClientRect();
    if (!rect) return;

    const targetX = e.clientX - rect.left - CHAR_SIZE / 2;
    const targetY = e.clientY - rect.top - CHAR_SIZE / 2;

    const dx = targetX - charPos.x;
    const dy = targetY - charPos.y;

    // Determine primary direction
    if (Math.abs(dx) > Math.abs(dy)) {
      setDirection(dx > 0 ? 'right' : 'left');
    } else {
      setDirection(dy > 0 ? 'down' : 'up');
    }

    // Animate to position
    setIsMoving(true);
    const newX = Math.max(0, Math.min(worldSize.width - CHAR_SIZE, targetX));
    const newY = Math.max(0, Math.min(worldSize.height - CHAR_SIZE, targetY));
    
    setCharPos({ x: newX, y: newY });
    
    const zone = checkZoneCollision(newX, newY);
    setActiveZone(zone);
    handleZoneVisit(zone);

    setTimeout(() => setIsMoving(false), 300);
  };

  const renderModalContent = () => {
    switch (openModal) {
      case 'about':
        return <AboutModal />;
      case 'skills':
        return <SkillsModal />;
      case 'projects':
        return <ProjectsModal />;
      case 'certifications':
        return <CertificationsModal />;
      case 'contact':
        return <ContactModal />;
      default:
        return null;
    }
  };

  const getModalProps = () => {
    const zone = zones.find(z => z.id === openModal);
    return zone || { icon: '📄', color: 'primary' as const };
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* CRT Scanline overlay */}
      <div className="crt-overlay" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-sm border-b-4 border-primary p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎮</span>
            <h1 className="font-pixel text-sm text-primary neon-glow-cyan">
              RetroQuest
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowBadges(!showBadges)}
              className="pixel-btn flex items-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline font-pixel text-[8px]">
                {badges.filter(b => b.unlocked).length}/{badges.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main game world */}
      <div
        ref={worldRef}
        onClick={handleWorldClick}
        className="w-full h-full pt-16 starfield cursor-crosshair"
        style={{ minHeight: '100vh' }}
      >
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Welcome text */}
        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-center z-30 pointer-events-none">
          <h2 className="font-pixel text-lg sm:text-xl text-primary neon-glow-cyan mb-2">
            {personalInfo.name}
          </h2>
          <p className="font-pixel text-[10px] text-secondary">
            {personalInfo.title}
          </p>
          <p className="font-pixel text-[8px] text-muted-foreground mt-2">
            Navigate the world to explore my portfolio
          </p>
        </div>

        {/* Game zones */}
        {zones.map(zone => (
          <GameZone
            key={zone.id}
            {...zone}
            isActive={activeZone === zone.id}
            onClick={() => setOpenModal(zone.id)}
          />
        ))}

        {/* Player character */}
        <PixelCharacter
          x={charPos.x}
          y={charPos.y}
          direction={direction}
          isMoving={isMoving}
        />
      </div>

      {/* Controls hint */}
      <ControlsHint />

      {/* Badge panel */}
      <BadgePanel
        badges={badges}
        isOpen={showBadges}
        onClose={() => setShowBadges(false)}
      />

      {/* Modal */}
      <GameModal
        isOpen={openModal !== null}
        onClose={() => setOpenModal(null)}
        title={openModal?.toUpperCase() || ''}
        icon={getModalProps().icon}
        color={getModalProps().color}
      >
        {renderModalContent()}
      </GameModal>
    </div>
  );
};

export default GameWorld;
