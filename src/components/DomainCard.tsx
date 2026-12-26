import type { FC } from 'react';
import type { DomainId } from '../types/learning';

interface DomainCardProps {
  id: DomainId;
  name: string;
  onSelect: (domainId: DomainId) => void;
}

export const DomainCard: FC<DomainCardProps> = ({ id, name, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-label={`Open ${name}`}
      className="liquid-glass liquid-glass-refraction liquid-domain-card group relative flex h-[96px] w-[300px] cursor-pointer items-center justify-center overflow-hidden rounded-[24px] px-7 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:h-[108px] sm:w-[350px] lg:h-[122px] lg:w-[400px] xl:w-[430px]"
    >
      {/* Subtle outer liquid aura on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(125deg, rgba(34,211,238,0.22) 0%, rgba(59,130,246,0.06) 48%, rgba(217,70,239,0.22) 100%)',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />

      <span className="relative z-10 text-[16px] font-medium tracking-[-0.01em] text-white/92 transition-colors duration-300 group-hover:text-white sm:text-[18px] lg:text-[20px]">
        {name}
      </span>
    </button>
  );
};
