import { ChevronLeft, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AddLessonModal } from './components/AddLessonModal';
import { AddTopicModal } from './components/AddTopicModal';
import { DomainGrid } from './components/DomainGrid';
import { LessonPanel } from './components/LessonPanel';
import { LiquidBackground } from './components/LiquidBackground';
import { TopicCarousel } from './components/TopicCarousel';
import {
  createEntityId,
  loadLearningState,
  saveLearningState,
} from './storage/learningStorage';
import type { DomainId, LearningStoreState, Lesson, Topic } from './types/learning';

export function App() {
  const [store, setStore] = useState<LearningStoreState>(() => loadLearningState());
  const [activeDomainId, setActiveDomainId] = useState<DomainId | null>(null);
  const [isAddTopicOpen, setIsAddTopicOpen] = useState(false);
  const [isAddLessonOpen, setIsAddLessonOpen] = useState(false);

  useEffect(() => {
    saveLearningState(store);
  }, [store]);

  const activeDomain = activeDomainId ? store.domains[activeDomainId] : null;
  const selectedTopic = activeDomain
    ? activeDomain.topics.find((t) => t.id === activeDomain.selectedTopicId) ??
      activeDomain.topics[0]
    : undefined;

  const handleSelectDomain = (domainId: DomainId) => {
    setIsAddTopicOpen(false);
    setIsAddLessonOpen(false);
    setActiveDomainId(domainId);
  };

  const handleBackHome = () => {
    setIsAddTopicOpen(false);
    setIsAddLessonOpen(false);
    setActiveDomainId(null);
  };

  const handleSelectTopic = (topicId: string) => {
    if (!activeDomainId) return;
    setStore((prev) => ({
      ...prev,
      domains: {
        ...prev.domains,
        [activeDomainId]: {
          ...prev.domains[activeDomainId],
          selectedTopicId: topicId,
        },
      },
    }));
  };

  const handleAddTopic = (topicName: string) => {
    if (!activeDomainId) return;
    const newTopic: Topic = {
      id: createEntityId('topic'),
      name: topicName,
      lessons: [],
      createdAt: new Date().toISOString(),
    };

    setStore((prev) => {
      const domain = prev.domains[activeDomainId];
      return {
        ...prev,
        domains: {
          ...prev.domains,
          [activeDomainId]: {
            ...domain,
            topics: [...domain.topics, newTopic],
            selectedTopicId: newTopic.id,
          },
        },
      };
    });
  };

  const handleAddLesson = (lessonName: string) => {
    if (!activeDomainId || !selectedTopic) return;
    const newLesson: Lesson = {
      id: createEntityId('lesson'),
      name: lessonName,
      revisions: Array.from({ length: 10 }, () => false),
      createdAt: new Date().toISOString(),
    };

    setStore((prev) => {
      const domain = prev.domains[activeDomainId];
      return {
        ...prev,
        domains: {
          ...prev.domains,
          [activeDomainId]: {
            ...domain,
            topics: domain.topics.map((topic) =>
              topic.id === selectedTopic.id
                ? { ...topic, lessons: [...topic.lessons, newLesson] }
                : topic,
            ),
          },
        },
      };
    });
  };

  const handleToggleRevision = (lessonId: string, revisionIndex: number) => {
    if (!activeDomainId || !selectedTopic) return;

    setStore((prev) => {
      const domain = prev.domains[activeDomainId];
      return {
        ...prev,
        domains: {
          ...prev.domains,
          [activeDomainId]: {
            ...domain,
            topics: domain.topics.map((topic) =>
              topic.id !== selectedTopic.id
                ? topic
                : {
                    ...topic,
                    lessons: topic.lessons.map((lesson) =>
                      lesson.id !== lessonId
                        ? lesson
                        : {
                            ...lesson,
                            revisions: lesson.revisions.map((done, idx) =>
                              idx === revisionIndex ? !done : done,
                            ),
                          },
                    ),
                  },
            ),
          },
        },
      };
    });
  };

  return (
    <div className="relative min-h-[100dvh] w-full">
      <LiquidBackground />

      {!activeDomain ? (
        <DomainGrid domains={store.domains} onSelectDomain={handleSelectDomain} />
      ) : (
        <main
          key={activeDomain.id}
          className="animate-page-in mx-auto flex min-h-[100dvh] w-full max-w-[1280px] flex-col px-4 pb-10 pt-5 sm:px-8 sm:pt-7"
        >
          {/* Top Navigation */}
          <nav
            aria-label="Domain controls"
            className="mx-auto flex w-full max-w-[1180px] items-center justify-between"
          >
            <button
              type="button"
              onClick={handleBackHome}
              className="liquid-glass-btn flex cursor-pointer items-center gap-1.5 rounded-[12px] px-4 py-2 text-[13.5px] font-medium text-white/90"
            >
              <ChevronLeft className="h-4 w-4 text-white/80" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAddTopicOpen(true)}
              className="liquid-glass-btn flex cursor-pointer items-center gap-1.5 rounded-[12px] px-4 py-2 text-[13.5px] font-medium text-white/90"
            >
              <Plus className="h-4 w-4 text-cyan-300" />
              <span>Add Topic</span>
            </button>
          </nav>

          {/* Horizontal Circular Topic Carousel */}
          <div className="mt-4 sm:mt-5">
            <TopicCarousel
              domainId={activeDomain.id}
              topics={activeDomain.topics}
              selectedTopicId={selectedTopic?.id ?? ''}
              onSelectTopic={handleSelectTopic}
            />
          </div>

          {/* Large Liquid Glass Lesson Panel */}
          <div className="mt-3 sm:mt-4">
            <LessonPanel
              domainName={activeDomain.name}
              selectedTopic={selectedTopic}
              onOpenAddLesson={() => setIsAddLessonOpen(true)}
              onToggleRevision={handleToggleRevision}
            />
          </div>

          {/* Popups */}
          <AddTopicModal
            isOpen={isAddTopicOpen}
            existingTopicNames={activeDomain.topics.map((t) => t.name)}
            onAddTopic={handleAddTopic}
            onClose={() => setIsAddTopicOpen(false)}
          />

          <AddLessonModal
            isOpen={isAddLessonOpen}
            onAddLesson={handleAddLesson}
            onClose={() => setIsAddLessonOpen(false)}
          />
        </main>
      )}
    </div>
  );
}

export default App;
