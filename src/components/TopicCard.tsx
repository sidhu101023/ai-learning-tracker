import type { FC } from 'react';

interface TopicCardProps {
  name: string;
  offset: number;
  translateX: number;
  scale: number;
  opacity: number;
  zIndex: number;
  isActive: boolean;
  isHiddenBuffer: boolean;
  onClick: () => void;
}

export const TopicCard: FC<TopicCardProps> = ({
  name,
  offset,
  translateX,
  scale,
  opacity,
  zIndex,
  isActive,
  isHiddenBuffer,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={isHiddenBuffer ? -1 : 0}
      aria-current={isActive ? 'true' : undefined}
      aria-label={isActive ? `${name} (selected topic)` : `Select ${name}`}
      style={{
        transform: `translate3d(calc(-50% + ${translateX}px), -50%, 0) scale(${scale})`,
        opacity,
        zIndex,
        pointerEvents: isHiddenBuffer ? 'none' : 'auto',
      }}
      className={[
        'liquid-glass absolute left-1/2 top-1/2 flex h-[144px] w-[144px] cursor-pointer flex-col items-center justify-center rounded-[22px] px-3.5 text-center transition-[transform,opacity,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400',
        isActive
          ? 'animated-gradient-ring active-topic-glow border-transparent'
          : 'hover:border-white/30 hover:brightness-110',
      ].join(' ')}
      data-offset={offset}
    >
      {/* Inner liquid glass specular refraction */}
      <span
        aria-hidden="true"
        className="liquid-glass-refraction pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]"
      />

      {/* Subtle inner luminous tint on the active center card */}
      {isActive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px]"
          style={{
            background:
              'radial-gradient(circle at 30% 20%, rgba(34, 211, 238, 0.16), transparent 55%), radial-gradient(circle at 75% 82%, rgba(217, 70, 239, 0.18), transparent 60%)',
          }}
        />
      )}

      <span
        className={[
          'relative z-10 line-clamp-4 leading-snug tracking-[-0.01em] transition-colors duration-300',
          isActive
            ? 'text-[14px] font-semibold text-white drop-shadow-[0_2px_10px_rgba(34,211,238,0.22)]'
            : 'text-[13.5px] font-medium text-white/82',
        ].join(' ')}
      >
        {name}
      </span>
    </button>
  );
};
