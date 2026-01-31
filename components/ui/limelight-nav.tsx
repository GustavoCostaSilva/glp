import React, { useState, useRef, useLayoutEffect, cloneElement } from 'react';
import { Home, Compass, Bell } from 'lucide-react';

// --- Internal Types and Defaults ---

type NavItem = {
  id: string | number;
  icon: React.ReactElement;
  label?: string;
  onClick?: () => void;
};

const defaultNavItems: NavItem[] = [
  { id: 'default-home', icon: <Home />, label: 'Home' },
  { id: 'default-explore', icon: <Compass />, label: 'Explore' },
  { id: 'default-notifications', icon: <Bell />, label: 'Notifications' },
];

type LimelightNavProps = {
  items?: NavItem[];
  defaultActiveIndex?: number;
  onTabChange?: (index: number) => void;
  className?: string;
  limelightClassName?: string;
  iconContainerClassName?: string;
  iconClassName?: string;
};

/**
 * An adaptive-width navigation bar with a "limelight" effect that highlights the active item.
 */
export const LimelightNav = ({
  items = defaultNavItems,
  defaultActiveIndex = 0,
  onTabChange,
  className,
  limelightClassName,
  iconContainerClassName,
  iconClassName,
}: LimelightNavProps) => {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [isReady, setIsReady] = useState(false);
  const navItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (items.length === 0) return;

    const limelight = limelightRef.current;
    const activeItem = navItemRefs.current[activeIndex];
    
    if (limelight && activeItem) {
      const newLeft = activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
      limelight.style.left = `${newLeft}px`;

      if (!isReady) {
        setTimeout(() => setIsReady(true), 50);
      }
    }
  }, [activeIndex, isReady, items]);

  if (items.length === 0) {
    return null; 
  }

  const handleItemClick = (index: number, itemOnClick?: () => void) => {
    setActiveIndex(index);
    onTabChange?.(index);
    itemOnClick?.();
  };

  return (
    <nav className={`relative inline-flex items-center justify-around w-full h-20 rounded-2xl bg-midnight-900/90 backdrop-blur-xl border border-white/10 px-2 shadow-2xl shadow-black ${className}`}>
      {items.map(({ id, icon, label, onClick }, index) => (
          <a
            key={id}
            ref={el => (navItemRefs.current[index] = el)}
            className={`relative z-20 flex flex-col h-full flex-1 cursor-pointer items-center justify-center gap-1 ${iconContainerClassName}`}
            onClick={() => handleItemClick(index, onClick)}
            aria-label={label}
          >
            {cloneElement(icon, {
              size: 20,
              className: `transition-all duration-300 ease-in-out ${
                activeIndex === index ? 'text-midnight-950 scale-110' : 'text-slate-500 hover:text-white'
              } ${icon.props.className || ''} ${iconClassName || ''}`,
            })}
            {label && (
               <span className={`text-[9px] font-mono uppercase tracking-widest transition-all duration-300 ${activeIndex === index ? 'text-midnight-950 font-bold translate-y-1' : 'text-slate-500 opacity-0 scale-0'}`}>
                 {label}
               </span>
            )}
          </a>
      ))}

      {/* Spotlight Effect */}
      <div 
        ref={limelightRef}
        className={`absolute top-0 z-10 w-16 h-full rounded-none pointer-events-none ${
          isReady ? 'transition-[left] duration-400 ease-in-out' : ''
        } ${limelightClassName}`}
        style={{ left: '-999px' }}
      >
        {/* The Light Beam */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-full bg-gradient-to-b from-gold-500 to-transparent opacity-80 blur-md rounded-t-sm" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-gold-400 blur-[2px]" />
      </div>
    </nav>
  );
};
