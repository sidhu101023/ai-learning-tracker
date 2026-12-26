import type { FC } from 'react';
import type { DomainData, DomainId } from '../types/learning';
import { DomainCard } from './DomainCard';

interface DomainGridProps {
  domains: Record<DomainId, DomainData>;
  onSelectDomain: (domainId: DomainId) => void;
}

const LEFT_DOMAINS: readonly DomainId[] = ['cs-fundamentals', 'mathematics', 'aiml'];
const RIGHT_DOMAINS: readonly DomainId[] = ['genai-llm', 'agentic-ai', 'software-dev'];
const BOTTOM_CENTER_DOMAIN: DomainId = 'advanced-ai';

export const DomainGrid: FC<DomainGridProps> = ({ domains, onSelectDomain }) => {
  return (
    <main className="animate-page-in flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-8">
      <div className="flex flex-col items-center">
        {/* Symmetrical Left (3) & Right (3) Stacks */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-20 lg:gap-x-32 xl:gap-x-44">
          <div className="flex flex-col items-center gap-5 lg:gap-7">
            {LEFT_DOMAINS.map((domainId) => (
              <DomainCard
                key={domainId}
                id={domainId}
                name={domains[domainId].name}
                onSelect={onSelectDomain}
              />
            ))}
          </div>

          <div className="flex flex-col items-center gap-5 lg:gap-7">
            {RIGHT_DOMAINS.map((domainId) => (
              <DomainCard
                key={domainId}
                id={domainId}
                name={domains[domainId].name}
                onSelect={onSelectDomain}
              />
            ))}
          </div>
        </div>

        {/* Seventh Domain Positioned at Bottom Center */}
        <div className="mt-5 flex justify-center lg:mt-7">
          <DomainCard
            id={BOTTOM_CENTER_DOMAIN}
            name={domains[BOTTOM_CENTER_DOMAIN].name}
            onSelect={onSelectDomain}
          />
        </div>
      </div>
    </main>
  );
};
