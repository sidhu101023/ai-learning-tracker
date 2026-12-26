import { createInitialLearningState } from '../data/seedData';
import type { DomainId, LearningStoreState, Lesson, Topic } from '../types/learning';
import { DOMAIN_ORDER } from '../types/learning';

export const STORAGE_KEY = 'cs_ai_learning_tracker_v1';

function normalizeRevisions(input: unknown): boolean[] {
  if (!Array.isArray(input)) {
    return Array.from({ length: 10 }, () => false);
  }
  return Array.from({ length: 10 }, (_, idx) => Boolean(input[idx]));
}

function isValidLesson(item: unknown): item is Lesson {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Partial<Lesson>;
  return typeof candidate.id === 'string' && typeof candidate.name === 'string';
}

function isValidTopic(item: unknown): item is Topic {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Partial<Topic>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    Array.isArray(candidate.lessons)
  );
}

export function loadLearningState(): LearningStoreState {
  const fallback = createInitialLearningState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveLearningState(fallback);
      return fallback;
    }

    const parsed = JSON.parse(raw) as Partial<LearningStoreState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.domains) {
      saveLearningState(fallback);
      return fallback;
    }

    const mergedDomains = { ...fallback.domains };
    const legacyAimlTopicIds = new Set([
      'aiml-sup',
      'aiml-unsup',
      'aiml-dl',
      'aiml-cv',
      'aiml-seq',
      'aiml-rl',
      'aiml-eval',
    ]);
    const legacyMathTopicIds = new Set([
      'math-linalg',
      'math-prob',
      'math-calc',
      'math-opt',
      'math-stats',
      'math-info',
      'math-discrete',
    ]);
    const legacyCsTopicIds = new Set([
      'cs-dsa',
      'cs-os',
      'cs-dbms',
      'cs-cn',
      'cs-coa',
      'cs-toc',
      'cs-compilers',
    ]);
    const legacyGenAiTopicIds = new Set([
      'genai-pretrain',
      'genai-align',
      'genai-diff',
      'genai-core',
      'genai-rag',
      'genai-inf',
      'genai-ctx',
    ]);
    const legacyAgenticTopicIds = new Set([
      'ag-patterns',
      'ag-tools',
      'ag-mem',
      'ag-multi',
      'ag-browser',
      'ag-eval',
      'ag-code',
    ]);
    const legacySoftwareDevTopicIds = new Set([
      'sd-ts',
      'sd-back',
      'sd-sys',
      'sd-devops',
      'sd-test',
      'sd-obs',
      'sd-git',
    ]);
    const legacyAdvancedAiTopicIds = new Set([
      'adv-sys',
      'adv-kern',
      'adv-serv',
      'adv-moe',
      'adv-mlops',
      'adv-synth',
      'adv-edge',
    ]);

    for (const domainId of DOMAIN_ORDER) {
      const savedDomain = parsed.domains[domainId as DomainId];
      if (!savedDomain || !Array.isArray(savedDomain.topics) || savedDomain.topics.length === 0) {
        continue;
      }

      // Replace the previous AIML demo curriculum in saved browser data with the new seed.
      if (
        domainId === 'aiml' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacyAimlTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      if (
        domainId === 'mathematics' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacyMathTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      if (
        domainId === 'cs-fundamentals' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacyCsTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      if (
        domainId === 'genai-llm' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacyGenAiTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      if (
        domainId === 'agentic-ai' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacyAgenticTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      if (
        domainId === 'software-dev' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacySoftwareDevTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      if (
        domainId === 'advanced-ai' &&
        savedDomain.topics.some(
          (topic) => isValidTopic(topic) && legacyAdvancedAiTopicIds.has(topic.id),
        )
      ) {
        continue;
      }

      const validTopics: Topic[] = savedDomain.topics.filter(isValidTopic).map((topic) => ({
        id: topic.id,
        name: topic.name,
        createdAt: typeof topic.createdAt === 'string' ? topic.createdAt : new Date().toISOString(),
        lessons: topic.lessons.filter(isValidLesson).map((lesson) => ({
          id: lesson.id,
          name: lesson.name,
          createdAt:
            typeof lesson.createdAt === 'string' ? lesson.createdAt : new Date().toISOString(),
          revisions: normalizeRevisions(lesson.revisions),
        })),
      }));

      if (validTopics.length === 0) continue;

      const selectedExists = validTopics.some((t) => t.id === savedDomain.selectedTopicId);
      mergedDomains[domainId] = {
        id: domainId,
        name: fallback.domains[domainId].name,
        topics: validTopics,
        selectedTopicId: selectedExists ? savedDomain.selectedTopicId : validTopics[0].id,
      };
    }

    return {
      version: 1,
      domains: mergedDomains,
    };
  } catch {
    return fallback;
  }
}

export function saveLearningState(state: LearningStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode failures gracefully
  }
}

export function createEntityId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
