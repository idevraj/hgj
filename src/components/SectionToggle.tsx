import { useState, useEffect } from 'react';
import { AppSection } from '@/types/goal';
import { CheckSquare, Target, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SectionToggleProps {
  section: AppSection;
  onSectionChange: (section: AppSection) => void;
}

export function SectionToggle({ section, onSectionChange }: SectionToggleProps) {
  const [animatingSection, setAnimatingSection] = useState<AppSection | null>(null);

  const handleClick = (newSection: AppSection) => {
    if (newSection === section) return;
    setAnimatingSection(newSection);
    onSectionChange(newSection);
  };

  useEffect(() => {
    if (animatingSection) {
      const timer = setTimeout(() => setAnimatingSection(null), 400);
      return () => clearTimeout(timer);
    }
  }, [animatingSection]);

  const IconWrapper = ({ 
    icon: Icon, 
    isActive, 
    isAnimating 
  }: { 
    icon: typeof CheckSquare; 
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
      style={{
        animationName: isAnimating ? 'text-write' : 'none',
      }}
    >
      {text}
    </span>
  );

  return (
    <div className="card-neon p-1 sm:p-1.5 flex rounded-lg sm:rounded-xl overflow-hidden animate-fade-in">
      <button
        onClick={() => handleClick('habits')}
        className={cn(
          "flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm",
          section === 'habits' ? 'toggle-active' : 'toggle-inactive',
          animatingSection === 'habits' && 'scale-[1.02]'
        )}
      >
        <IconWrapper 
          icon={CheckSquare} 
          isActive={section === 'habits'} 
          isAnimating={animatingSection === 'habits'} 
        />
        <TextWrapper text="Habits" isAnimating={animatingSection === 'habits'} />
      </button>
      <button
        onClick={() => handleClick('journal')}
        className={cn(
          "flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm",
          section === 'journal' ? 'toggle-active' : 'toggle-inactive',
          animatingSection === 'journal' && 'scale-[1.02]'
        )}
      >
        <IconWrapper 
          icon={BookOpen} 
          isActive={section === 'journal'} 
          isAnimating={animatingSection === 'journal'} 
        />
        <TextWrapper text="Journal" isAnimating={animatingSection === 'journal'} />
      </button>
      <button
        onClick={() => handleClick('goals')}
        className={cn(
          "flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm",
          section === 'goals' ? 'toggle-active' : 'toggle-inactive',
          animatingSection === 'goals' && 'scale-[1.02]'
        )}
      >
        <IconWrapper 
          icon={Target} 
          isActive={section === 'goals'} 
          isAnimating={animatingSection === 'goals'} 
        />
        <TextWrapper text="Goals" isAnimating={animatingSection === 'goals'} />
      </button>
    </div>
  );
}
