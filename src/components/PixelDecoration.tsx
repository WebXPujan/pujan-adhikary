
import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { 
  Star, 
  Sparkles, 
  Zap, 
  X, 
  Circle, 
  Square, 
  Triangle, 
  Diamond, 
  Heart,
  Snowflake,
  FlowerIcon,
  Atom,
  Puzzle,
  Asterisk,
  Syringe,
  SunIcon,
  MoonIcon,
  CloudIcon
} from 'lucide-react';

interface PixelDecorationProps {
  className?: string;
  pattern?: 'random' | 'corners' | 'scattered' | 'grid' | 'wave' | 'spiral';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'accent' | 'muted' | 'rainbow';
  density?: 'low' | 'medium' | 'high' | 'ultra';
  animation?: 'pulse' | 'spin' | 'bounce' | 'float' | 'twinkle' | 'none';
}

const PixelDecoration: React.FC<PixelDecorationProps> = ({
  className,
  pattern = 'random',
  size = 'md',
  color = 'primary',
  density = 'medium',
  animation = 'pulse'
}) => {
  // Define size classes
  const sizeClasses = {
    xs: 'h-2 w-2',
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
    xl: 'h-6 w-6'
  };

  // Define color classes
  const colorClasses = {
    primary: 'text-primary/40',
    secondary: 'text-secondary/40',
    accent: 'text-brand-accent/40',
    muted: 'text-muted-foreground/40',
    rainbow: '' // Special case handled in element generation
  };

  // Define animation classes
  const animationClasses = {
    pulse: 'animate-pulse',
    spin: 'animate-spin',
    bounce: 'animate-bounce',
    float: 'animate-float',
    twinkle: 'animate-twinkle',
    none: ''
  };

  // Array of possible icons
  const icons = [
    Star, Sparkles, Zap, X, Circle, Square, Triangle, Diamond, Heart,
    Snowflake, FlowerIcon, Atom, Puzzle, Asterisk, Syringe, SunIcon, MoonIcon, CloudIcon
  ];

  // Array of pixel shapes (as JSX)
  const pixelShapes = [
    <div className="h-full w-full rounded-none bg-current"></div>,
    <div className="h-full w-full rounded-full bg-current"></div>,
    <div className="h-full w-full transform rotate-45 bg-current"></div>,
    <div className="h-3/4 w-3/4 mx-auto rounded-sm bg-current"></div>,
    <div className="h-1/2 w-full rounded-t-lg bg-current"></div>
  ];

  // Generate rainbow color based on index
  const getRainbowColor = (index: number) => {
    const hue = (index * 30) % 360;
    return { color: `hsla(${hue}, 80%, 60%, 0.6)` };
  };

  // Generate position classes based on pattern
  const generatePositionClasses = (index: number, total: number) => {
    if (pattern === 'corners') {
      // Position in corners and edges
      const positions = [
        'top-2 left-2',
        'top-2 right-2',
        'bottom-2 left-2',
        'bottom-2 right-2',
        'top-2 left-1/2 -translate-x-1/2',
        'right-2 top-1/2 -translate-y-1/2',
        'bottom-2 left-1/2 -translate-x-1/2',
        'left-2 top-1/2 -translate-y-1/2'
      ];
      return positions[index % positions.length];
    } else if (pattern === 'scattered') {
      // Scattered pattern with better organization
      const rows = ['top-[15%]', 'top-1/4', 'top-1/3', 'top-1/2', 'top-2/3', 'top-3/4', 'bottom-[15%]'];
      const cols = ['left-[15%]', 'left-1/4', 'left-1/3', 'left-1/2', 'left-2/3', 'left-3/4', 'right-[15%]'];
      
      // Ensure a good distribution by using both index values
      const rowIndex = (index + Math.floor(index / cols.length)) % rows.length;
      const colIndex = index % cols.length;
      
      return `${rows[rowIndex]} ${cols[colIndex]}`;
    } else if (pattern === 'grid') {
      // Create a grid pattern
      const gridSize = Math.ceil(Math.sqrt(total));
      const row = Math.floor(index / gridSize);
      const col = index % gridSize;
      
      const topPercentage = ((row + 1) * 100 / (gridSize + 1));
      const leftPercentage = ((col + 1) * 100 / (gridSize + 1));
      
      return `top-[${topPercentage}%] left-[${leftPercentage}%]`;
    } else if (pattern === 'wave') {
      // Create a wave pattern
      const leftPercentage = (index * 100 / total);
      const waveAmplitude = 15;
      const wavePeriod = total / 2;
      const topOffset = waveAmplitude * Math.sin((index / wavePeriod) * Math.PI * 2);
      const topPercentage = 50 + topOffset;
      
      return `top-[${topPercentage}%] left-[${leftPercentage}%]`;
    } else if (pattern === 'spiral') {
      // Create a spiral pattern
      const angle = (index / total) * Math.PI * 10;
      const distance = (index / total) * 40;
      const leftPercentage = 50 + distance * Math.cos(angle);
      const topPercentage = 50 + distance * Math.sin(angle);
      
      return `top-[${topPercentage}%] left-[${leftPercentage}%]`;
    } else {
      // Random positions
      const top = Math.floor(Math.random() * 80) + 10;
      const left = Math.floor(Math.random() * 80) + 10;
      return `top-[${top}%] left-[${left}%]`;
    }
  };

  // Determine number of elements based on density
  const getCount = () => {
    switch (density) {
      case 'low': return 8;
      case 'medium': return 15;
      case 'high': return 25;
      case 'ultra': return 40;
      default: return 15;
    }
  };

  // Memoize the generated elements to avoid recreating them on every render
  const elements = useMemo(() => {
    const count = getCount();
    const generatedElements = [];

    for (let i = 0; i < count; i++) {
      // Randomly choose between icon and shape
      const useIcon = Math.random() > 0.5;
      
      // For icons
      let content;
      if (useIcon) {
        const IconComponent = icons[Math.floor(Math.random() * icons.length)];
        content = <IconComponent className="w-full h-full" />;
      } else {
        // For pixel shapes
        const shapeIndex = Math.floor(Math.random() * pixelShapes.length);
        content = pixelShapes[shapeIndex];
      }
      
      // Apply rainbow color if selected
      const style = color === 'rainbow' ? getRainbowColor(i) : {};
      
      // Calculate delay based on pattern to create sequence effects
      let delay;
      if (pattern === 'wave' || pattern === 'spiral') {
        delay = `${i * 0.1}s`;
      } else {
        delay = `${Math.random() * 2}s`;
      }
      
      // Calculate duration with slight variations for natural feel
      const duration = `${2 + Math.random() * 2}s`;
      
      generatedElements.push(
        <div 
          key={i} 
          className={cn(
            'absolute transform -translate-x-1/2 -translate-y-1/2',
            sizeClasses[size],
            color !== 'rainbow' && colorClasses[color],
            animationClasses[animation],
            generatePositionClasses(i, count)
          )}
          style={{
            ...style,
            animationDelay: delay,
            animationDuration: duration
          }}
        >
          {content}
        </div>
      );
    }

    return generatedElements;
  }, [pattern, size, color, density, animation]);

  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none z-10', className)}>
      {elements}
    </div>
  );
};

export default PixelDecoration;
