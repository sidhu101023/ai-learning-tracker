import { Check } from 'lucide-react';
import type { FC } from 'react';
import type { Lesson } from '../types/learning';
import { RevisionCheckbox } from './RevisionCheckbox';

interface LessonRowProps {
  lesson: Lesson;
  onToggleRevision: (lessonId: string, revisionIndex: number) => void;
}

export const LessonRow: FC<LessonRowProps> = ({ lesson, onToggleRevision }) => {
  const completedCount = lesson.revisions.filter(Boolean).length;
  const isComplete = completedCount === 10;

  return (
    <div
      className={[
        'group flex flex-col justify-between gap-3.5 border-b border-white/[0.08] px-5 py-4 transition-colors duration-300 last:border-b-0 sm:px-7 lg:flex-row lg:items-center lg:gap-6',
        isComplete
          ? 'bg-gradient-to-r from-cyan-500/[0.06] via-blue-500/[0.05] to-purple-500/[0.08]'
          : 'hover:bg-white/[0.025]',
      ].join(' ')}
    >
      {/* Left side: Lesson Name */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span
          className={[
            'truncate text-[14.5px] font-medium tracking-[-0.005em] transition-colors sm:text-[15.5px]',
            isComplete ? 'text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.28)]' : 'text-white/90',
          ].join(' ')}
          title={lesson.name}
        >
          {lesson.name}
        </span>
      </div>

      {/* Right side: 10 Square Checkboxes + Counter + Completion Status */}
      <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-4">
        <div
          className="flex items-center gap-1.5 sm:gap-2"
          role="group"
          aria-label={`Revision progress for ${lesson.name}`}
        >
          {lesson.revisions.map((checked, idx) => (
            <RevisionCheckbox
              key={idx}
              index={idx}
              checked={checked}
              isLessonComplete={isComplete}
              lessonName={lesson.name}
              onToggle={() => onToggleRevision(lesson.id, idx)}
            />
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2.5 sm:ml-1">
          <span
            className={[
              'min-w-[42px] text-right text-[13.5px] font-medium tabular-nums transition-colors',
              isComplete
                ? 'bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text font-semibold text-transparent'
                : 'text-white/65',
            ].join(' ')}
          >
            {completedCount}/10
          </span>

          <span
            aria-label={isComplete ? 'Revision complete' : 'Revision in progress'}
            title={isComplete ? 'Revision Complete (10/10)' : `${completedCount}/10 revisions completed`}
            className={[
              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
              isComplete
                ? 'border-cyan-300/75 bg-gradient-to-br from-cyan-400/90 to-purple-500/90 text-white shadow-[0_0_14px_rgba(34,211,238,0.55),0_0_20px_rgba(168,85,247,0.45)]'
                : 'border-white/15 bg-white/[0.04] text-white/25',
            ].join(' ')}
          >
            <Check strokeWidth={2.5} className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
};
