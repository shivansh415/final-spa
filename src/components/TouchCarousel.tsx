'use client';

import { useRef, useState, type ReactNode } from 'react';

interface TouchCarouselProps {
  children: ReactNode[];
  itemWidth?: string; // default '82vw'
  gap?: number; // default 12
  className?: string;
}

export default function TouchCarousel({ children, itemWidth = '82vw', gap = 12, className = '' }: TouchCarouselProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const handleScroll = () => {
    if (!ref.current) return;
    const el = ref.current;
    const itemWidthPx = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth + gap : el.offsetWidth;
    const index = Math.round(el.scrollLeft / itemWidthPx);
    setActive(index);
  };

  return (
    <div className={className}>
      <div
        ref={ref}
        className="touch-carousel flex overflow-x-auto"
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          gap: `${gap}px`,
          padding: '4px 20px 16px',
        }}
        onScroll={handleScroll}
      >
        {children.map((child, i) => (
          <div
            key={i}
            style={{
              flex: `0 0 ${itemWidth}`,
              scrollSnapAlign: 'start',
            }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      {children.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 pt-4">
          {children.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === active ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                backgroundColor: i === active ? '#C9A96E' : 'rgba(44,36,22,0.15)',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
