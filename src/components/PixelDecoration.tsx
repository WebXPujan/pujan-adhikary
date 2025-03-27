
import React from 'react';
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
  Heart
} from 'lucide-react';

interface PixelDecorationProps {
  className?: string;
  pattern?: 'random' | 'corners' | 'scattered';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
  density?: 'low' | 'medium' | 'high';
}

const PixelDecoration: React.FC<PixelDecorationProps> = ({
  className,
  pattern = 'random',
  size = 'md',
  color = 'primary',
  density = 'medium'
}) => {
  // Define size classes
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  // Define color classes
  const colorClasses = {
    primary: 'text-primary/30',
    secondary: 'text-secondary/30',
    accent: 'text-brand-accent/30',
    muted: 'text-muted-foreground/30'
  };

  // Array of possible icons
  const icons = [Star, Sparkles, Zap, X, Circle, Square, Triangle, Diamond, Heart];

  // Generate random position classes based on pattern
  const generatePositionClasses = (index: number) => {
    if (pattern === 'corners') {
      // Position in corners
      const positions = [
        'top-2 left-2',
        'top-2 right-2',
        'bottom-2 left-2',
        'bottom-2 right-2'
      ];
      return positions[index % positions.length];
    } else if (pattern === 'scattered') {
      // Scattered pattern with more organization
      const rows = ['top-1/4', 'top-1/2', 'bottom-1/4'];
      const cols = ['left-1/4', 'left-1/2', 'right-1/4'];
      return `${rows[index % rows.length]} ${cols[Math.floor(index / 3) % cols.length]}`;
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
      case 'low': return 5;
      case 'medium': return 10;
      case 'high': return 15;
      default: return 10;
    }
  };

  // Generate decorative elements
  const generateElements = () => {
    const count = getCount();
    const elements = [];

    for (let i = 0; i < count; i++) {
      // Pick a random icon
      const IconComponent = icons[Math.floor(Math.random() * icons.length)];
      
      elements.push(
        <div 
          key={i} 
          className={cn(
            'absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse',
            sizeClasses[size],
            colorClasses[color],
            generatePositionClasses(i)
          )}
          style={{
            animationDelay: `${i * 0.2}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        >
          <IconComponent className="w-full h-full" />
        </div>
      );
    }

    return elements;
  };

  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none z-10', className)}>
      {generateElements()}
    </div>
  );
};

export default PixelDecoration;
