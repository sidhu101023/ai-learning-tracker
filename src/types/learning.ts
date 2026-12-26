export type DomainId =
  | 'cs-fundamentals'
  | 'mathematics'
  | 'aiml'
  | 'genai-llm'
  | 'agentic-ai'
  | 'software-dev'
  | 'advanced-ai';

export interface Lesson {
  id: string;
  name: string;
  revisions: boolean[];
  createdAt: string;
}

export interface Topic {
  id: string;
  name: string;
  lessons: Lesson[];
  createdAt: string;
}

export interface DomainData {
  id: DomainId;
  name: string;
  topics: Topic[];
  selectedTopicId: string;
}

export interface LearningStoreState {
  version: number;
  domains: Record<DomainId, DomainData>;
}

export const DOMAIN_ORDER: readonly DomainId[] = [
  'cs-fundamentals',
  'mathematics',
  'aiml',
  'genai-llm',
  'agentic-ai',
  'software-dev',
  'advanced-ai',
] as const;

export const DOMAIN_NAMES: Record<DomainId, string> = {
  'cs-fundamentals': 'Computer Science Fundamentals',
  mathematics: 'Mathematics',
  aiml: 'AIML',
  'genai-llm': 'GenAI & LLM',
  'agentic-ai': 'Agentic AI',
  'software-dev': 'Software Development & Engineering',
  'advanced-ai': 'Advanced AI Engineering',
};
