import type { Metadata } from 'next';

// Type definitions for complete type safety across the platform

// ═══════════════════════════════════════════════════════════════
// ROADMAP TYPES
// ═══════════════════════════════════════════════════════════════

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CategoryType = 'primary' | 'secondary' | 'alternative' | 'advanced';
export type ResourceType = 'video' | 'article' | 'course' | 'tool' | 'practice';

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  url: string;
  duration?: string;
  difficulty: DifficultyLevel;
  upvotes: number;
  downvotes: number;
  thumbnail?: string;
  author: 'Official' | 'Community';
  tags: string[];
  submittedBy?: string;
  approved: boolean;
  roadmapId: string;
  topicId: string;
  createdAt: Date;
}

export interface RoadmapNode {
  id: string;
  label: string;
  category: CategoryType;
  description: string;
  videoUrl?: string;
  resources: Resource[];
  prerequisites: string[];
  nextTopics: string[];
  estimatedTime?: number; // in minutes
  keyTakeaways?: string[];
}

export interface RoadmapLevel {
  id: string;
  title: string;
  icon: string;
  description: string;
  nodes: RoadmapNode[];
  sequenceOrder: number;
}

export interface Roadmap {
  _id: string;
  title: string;
  description: string;
  subtitle: string;
  difficulty: string;
  totalModules: number;
  thumbnail: string;
  tags: string[];
  levels: RoadmapLevel[];
  estimatedCompletionDays: number;
  successRate?: number; // percentage of users who completed
  popularityScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════════════
// PROGRESS TYPES
// ═══════════════════════════════════════════════════════════════

export interface CompletedTopic {
  topicId: string;
  completedAt: Date;
  timeSpent: number; // in minutes
  resourcesUsed: string[]; // resource IDs
}

export interface UserProgress {
  id: string;
  userId: string;
  roadmapId: string;
  completedTopics: CompletedTopic[];
  progressPercentage: number;
  lastAccessed: Date;
  totalTimeSpent: number; // in minutes
  currentStreak: number;
  longestStreak: number;
  bookmarkedTopics: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface LearningStats {
  totalRoadmaps: number;
  completedRoadmaps: number;
  totalTopicsCompleted: number;
  totalTimeSpent: number; // in hours
  averageCompletionRate: number; // percentage
  currentStreak: number;
  badges: Badge[];
  lastActivity: Date;
}

// ═══════════════════════════════════════════════════════════════
// BADGE SYSTEM
// ═══════════════════════════════════════════════════════════════

export type BadgeType = 'streak' | 'completion' | 'speed' | 'consistency' | 'help';

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: BadgeType;
  unlockedAt: Date;
  progress?: number; // 0-100
}

// ═══════════════════════════════════════════════════════════════
// API RESPONSE TYPES
// ═══════════════════════════════════════════════════════════════

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ═══════════════════════════════════════════════════════════════
// REQUEST/RESPONSE PAYLOADS
// ═══════════════════════════════════════════════════════════════

export interface SaveProgressRequest {
  userId: string;
  roadmapId: string;
  topicId: string;
  timeSpent: number;
  resourcesUsed: string[];
}

export interface SubmitResourceRequest {
  roadmapId: string;
  topicId: string;
  title: string;
  type: ResourceType;
  url: string;
  duration?: string;
  difficulty: DifficultyLevel;
  tags: string[];
}

export interface SearchParams {
  query?: string;
  roadmapId?: string;
  difficulty?: DifficultyLevel;
  type?: ResourceType;
  sort?: 'popular' | 'recent' | 'trending';
  page?: number;
  limit?: number;
}

// ═══════════════════════════════════════════════════════════════
// DATABASE MODELS
// ═══════════════════════════════════════════════════════════════

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserBookmark {
  id: string;
  userId: string;
  roadmapId: string;
  topicId: string;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════════════
// CACHE TYPES
// ═══════════════════════════════════════════════════════════════

export interface CacheOptions {
  ttl?: number; // Time to live in seconds
  tags?: string[]; // For cache invalidation
  revalidate?: number; // ISR revalidation time
}

// ═══════════════════════════════════════════════════════════════
// METADATA TYPES
// ═══════════════════════════════════════════════════════════════

export interface RoadmapMetadata extends Metadata {
  title: string;
  description: string;
  openGraph?: {
    title: string;
    description: string;
    image: string;
    url: string;
  };
  twitter?: {
    card: 'summary_large_image';
    title: string;
    description: string;
    image: string;
  };
}
