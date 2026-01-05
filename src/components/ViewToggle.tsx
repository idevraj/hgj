import { useState, useEffect } from 'react';
import { ViewMode } from '@/types/habit';
import { BarChart3, Calendar, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ViewToggleProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function ViewToggle({ mode, onModeChange }: ViewToggleProps) {
  const [animatingMode, setAnimatingMode] = useState<ViewMode | null>(null);

  const handleClick = (newMode: ViewMode) => {
    if (newMode === mode) return;
    setAnimatingMode(newMode);
    onModeChange(newMode);
  };

  useEffect(() => {
    if (animatingMode) {
      const timer = setTimeout(() => setAnimatingMode(null), 400);
      return () => clearTimeout(timer);
    }
  }, [animatingMode]);

  const IconWrapper = ({ 
    icon: Icon, 
    isActive, 
    isAnimating 
  }: { 
    icon: typeof Calendar; 
    isActive: boolean; 
    isAnimating: boolean;
  }) => (
    <Icon 
      className={cn(
        "w-3.5 h-3.5 sm:w-4 sm:h-4 transition-all duration-300",
        isAnimating && "animate-bounce-subtle",
        isActive && "drop-shadow-[0_0_8px_currentColor]"
      )} 
    />
  );

  const TextWrapper = ({ 
    text, 
    isAnimating 
  }: { 
    text: string; 
    isAnimating: boolean;
  }) => (
    <span 
      className={cn(
        "transition-all duration-300 inline-block",
        isAnimating && "animate-text-write"
      )}
    >
      {text}
    </span>
  );

  return (
    <div className="card-neon p-1 sm:p-1.5 flex rounded-lg sm:rounded-xl overflow-hidden animate-fade-in">
      <button
        onClick={() => handleClick('monthly')}
        className={cn(
          "flex-1 py-2 sm:py-3 px-2 sm:px-6 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm",
          mode === 'monthly' ? 'toggle-active' : 'toggle-inactive',
          animatingMode === 'monthly' && 'scale-[1.02]'
        )}
      >
        <IconWrapper 
          icon={Calendar} 
          isActive={mode === 'monthly'} 
          isAnimating={animatingMode === 'monthly'} 
        />
        <TextWrapper text="Monthly" isAnimating={animatingMode === 'monthly'} />
      </button>
      <button
        onClick={() => handleClick('weekly')}
        className={cn(
          "flex-1 py-2 sm:py-3 px-2 sm:px-6 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm",
          mode === 'weekly' ? 'toggle-active' : 'toggle-inactive',
          animatingMode === 'weekly' && 'scale-[1.02]'
        )}
      >
        <IconWrapper 
          icon={CalendarDays} 
          isActive={mode === 'weekly'} 
          isAnimating={animatingMode === 'weekly'} 
        />
        <TextWrapper text="Weekly" isAnimating={animatingMode === 'weekly'} />
      </button>
      <button
        onClick={() => handleClick('analytics')}
        className={cn(
          "flex-1 py-2 sm:py-3 px-2 sm:px-6 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm",
          mode === 'analytics' ? 'toggle-active' : 'toggle-inactive',
          animatingMode === 'analytics' && 'scale-[1.02]'
        )}
      >
        <IconWrapper 
          icon={BarChart3} 
          isActive={mode === 'analytics'} 
          isAnimating={animatingMode === 'analytics'} 
        />
        <TextWrapper text="Analytics" isAnimating={animatingMode === 'analytics'} />
      </button>
    </div>
  );
}
