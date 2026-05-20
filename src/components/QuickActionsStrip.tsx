'use client';

const quickActions = [
  { emoji: '💆', label: 'Massage' },
  { emoji: '🧖', label: 'Body Wrap' },
  { emoji: '👫', label: 'Couples' },
];

export default function QuickActionsStrip() {
  const handleTap = () => {
    const el = document.querySelector('.services-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mobile-only overflow-hidden py-4" style={{ backgroundColor: '#FAF6F0' }}>
      <div
        className="touch-carousel flex overflow-x-auto gap-2.5 px-5"
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {quickActions.map(({ emoji, label }) => (
          <button
            key={label}
            onClick={handleTap}
            className="flex-shrink-0 flex items-center gap-1.5 rounded-full px-4 transition-all duration-200 active:scale-95"
            style={{
              height: '36px',
              border: '1px solid rgba(201,169,110,0.4)',
              color: '#C9A96E',
              fontSize: '14px',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              scrollSnapAlign: 'start',
              backgroundColor: 'transparent',
            }}
          >
            <span>{emoji}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
