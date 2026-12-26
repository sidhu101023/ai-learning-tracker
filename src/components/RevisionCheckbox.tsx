import { Check } from 'lucide-react';
import type { FC } from 'react';

interface RevisionCheckboxProps {
  index: number;
  checked: boolean;
  isLessonComplete: boolean;
  lessonName: string;
  onToggle: () => void;
}

export const RevisionCheckbox: FC<RevisionCheckboxProps> = ({
  index,
  checked,
  isLessonComplete,
  lessonName,
  onToggle,
}) => {
  const isPurpleStage = index >= 6;

  const checkedClasses = isPurpleStage
    ? 'border-purple-300/80 bg-gradient-to-br from-violet-500/85 via-purple-500/85 to-fuchsia-500/85 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_0_14px_rgba(168,85,247,0.52)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_0_18px_rgba(217,70,239,0.72)]'
    : 'border-cyan-300/80 bg-gradient-to-br from-cyan-400/85 via-sky-500/85 to-blue-600/85 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_0_14px_rgba(34,211,238,0.46)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_0_18px_rgba(56,189,248,0.68)]';

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={`${lessonName} revision ${index + 1} of 10`}
      onClick={onToggle}
      className={[
        'group/cb relative flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border backdrop-blur-md transition-all duration-200 ease-out active:scale-90 sm:h-[30px] sm:w-[30px]',
        checked
          ? checkedClasses
          : 'border-white/15 bg-white/[0.045] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),inset_0_-4px_10px_rgba(0,0,0,0.35)] hover:border-cyan-300/45 hover:bg-white/[0.1] hover:shadow-[0_0_12px_rgba(34,211,238,0.22)]',
        isLessonComplete && checked ? 'ring-1 ring-purple-300/35' : '',
      ].join(' ')}
    >
      {checked ? (
        <Check
          strokeWidth={2.75}
          className="animate-check-pop h-3.5 w-3.5 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.75)] sm:h-4 sm:w-4"
        />
      ) : (
        <span className="h-1 w-1 rounded-full bg-white/15 opacity-0 transition-opacity duration-200 group-hover/cb:opacity-100" />
      )}
    </button>
  );
};
