// User types
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
  isPremium: boolean;
  onboardingComplete: boolean;
  preferences?: UserPreferences;
  stats?: UserStats;
}

export interface UserPreferences {
  experienceLevel: 'none' | 'beginner' | 'intermediate' | 'advanced';
  capital: '<10k' | '10k-50k' | '50k-100k' | '>100k';
  interests: ('stocks' | 'forex' | 'crypto')[];
  dailyTime: '<30min' | '30min-1hr' | '1-2hrs' | '>2hrs';
  goal: 'side-income' | 'full-time' | 'long-term-investing';
}

export interface UserStats {
  totalModulesCompleted: number;
  currentStreak: number;
  longestStreak: number;
  joinedDate: Date;
}

// Roadmap types
export interface Roadmap {
  id: string;
  title: string;
  description: string;
  category: 'stocks' | 'forex' | 'crypto';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: string;
  nodes: RoadmapNode[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  position: { x: number; y: number };
  prerequisites: string[];
  resources: string[];
  estimatedTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

// Progress types
export interface UserProgress {
  userId: string;
  roadmapId: string;
  startedAt: Date;
  completedNodes: string[];
  currentNode: string;
  estimatedCompletion: Date;
  lastActivityAt: Date;
}

// Resource types
export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'course' | 'tool';
  url: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'stocks' | 'forex' | 'crypto';
  isPremium: boolean;
  ratings: {
    average: number;
    count: number;
  };
  createdAt: Date;
}

// AI Recommendations
export interface AIRecommendation {
  userId: string;
  recommendedPath: string;
  reasoning: string;
  nextSteps: string[];
  estimatedTimeline: string;
  generatedAt: Date;
  quizResponses: UserPreferences;
}

// Trading Journal (Premium)
export interface TradingJournalEntry {
  userId: string;
  entryId: string;
  tradeDate: Date;
  market: string;
  symbol: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  profit: number;
  notes: string;
  aiAnalysis?: {
    insights: string[];
    mistakes: string[];
    suggestions: string[];
    analyzedAt: Date;
  };
}
