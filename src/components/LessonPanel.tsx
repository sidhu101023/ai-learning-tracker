import { Plus } from 'lucide-react';
import type { FC } from 'react';
import type { Topic } from '../types/learning';
import { LessonRow } from './LessonRow';

interface LessonPanelProps {
  domainName: string;
  selectedTopic: Topic | undefined;
  onOpenAddLesson: () => void;
  onToggleRevision: (lessonId: string, revisionIndex: number) => void;
}

export const LessonPanel: FC<LessonPanelProps> = ({
  domainName,
  selectedTopic,
  onOpenAddLesson,
  onToggleRevision,
}) => {
  const lessons = selectedTopic?.lessons ?? [];

  return (
    <section
      aria-label={`${domainName} Topics and Revision Tracker`}
      className="liquid-glass-panel liquid-glass-refraction relative mx-auto flex w-full max-w-[1180px] flex-col overflow-hidden rounded-[24px]"
    >
      {/* Panel Header */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] px-5 py-4.5 sm:px-7 sm:py-5">
        <h1 className="text-[17px] font-semibold tracking-[-0.015em] text-white/95 sm:text-[20px]">
          {domainName} – Topics &amp; Revision Tracker
        </h1>

        <button
          type="button"
          onClick={onOpenAddLesson}
          className="liquid-glass-btn flex cursor-pointer items-center gap-1.5 rounded-[12px] px-4 py-2 text-[13.5px] font-medium text-white/92"
        >
          <Plus className="h-4 w-4 text-cyan-300" />
          <span>Add Lesson</span>
        </button>
      </header>

      {/* Lesson List */}
      <div className="glass-scrollbar relative z-10 max-h-[430px] overflow-y-auto">
        {lessons.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <p className="text-[14.5px] text-white/55">
              No lessons in <span className="font-medium text-white/85">{selectedTopic?.name}</span>{' '}
              yet. Click <span className="text-cyan-300">+ Add Lesson</span> to add your first lesson.
            </p>
          </div>
        ) : (
          lessons.map((lesson) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              onToggleRevision={onToggleRevision}
            />
          ))
        )}
      </div>
    </section>
  );
};
