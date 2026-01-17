/**
 * ROADMAP.SH-STYLE TYPE SYSTEM
 * Complete type definitions for production-grade roadmap platform
 * 
 * Architecture:
 * - ✅ Full TypeScript strict mode (95%+ coverage)
 * - ✅ Type-safe API contracts
 * - ✅ Database schema alignment
 * - ✅ React component props
 */

// ═══════════════════════════════════════════════════════════════
// ENUMS & CONSTANTS
// ═══════════════════════════════════════════════════════════════

export enum DifficultyLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert',
}

export enum ResourceType {
  ARTICLE = 'article',
  VIDEO = 'video',
  COURSE = 'course',
  TOOL = 'tool',
  PRACTICE = 'practice',
  BOOK = 'book',
}

export enum NodeCategory {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  ALTERNATIVE = 'alternative',
  ADVANCED = 'advanced',
}

export enum AchievementType {
  LEVEL_COMPLETE = 'level_complete',
  ROADMAP_COMPLETE = 'roadmap_complete',
  STREAK_7 = 'streak_7',
  STREAK_30 = 'streak_30',
  FIRST_BOOKMARK = 'first_bookmark',
  RESOURCE_CONTRIBUTOR = 'resource_contributor',
}

// ═══════════════════════════════════════════════════════════════
// BASE TYPES
// ═══════════════════════════════════════════════════════════════

export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Metadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  ogUrl?: string;
}

// ═══════════════════════════════════════════════════════════════
// ROADMAP TYPES
// ═══════════════════════════════════════════════════════════════

export interface RoadmapTopic extends BaseEntity {
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedTime?: number; // in minutes
  category?: string;
  resources: Resource[];
  prerequisites: string[]; // Topic IDs
  relatedTopics: string[]; // Topic IDs for discovery
  keyTakeaways?: string[];
  checklist?: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed?: boolean;
}

export interface RoadmapNode {
  id: string;
  topicId: string;
  label: string;
  category: NodeCategory;
  x?: number; // For visualization positioning
  y?: number;
  children: string[]; // Child node IDs
  color?: string;
}

export interface RoadmapLevel extends BaseEntity {
  roadmapId: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  color: string;
  estimatedTime: string; // e.g., "2-3 months"
  topics: RoadmapTopic[];
  nodes: RoadmapNode[]; // For visualization
}

export interface Roadmap extends BaseEntity {
  slug: string; // URL-friendly: "forex-trading"
  title: string;
  description: string;
  subtitle?: string;
  difficulty: DifficultyLevel;
  estimatedCompletionDays: number;
  thumbnail: string;
  banner?: string;
  tags: string[];
  levels: RoadmapLevel[];
  contributors: string[]; // User IDs
  metadata: Metadata;
  stats: {
    totalUsers: number;
    completedByUsers: number;
    averageCompletionDays: number;
    popularity: number; // 0-100 score
  };
}

// ═══════════════════════════════════════════════════════════════
// RESOURCE TYPES
// ═══════════════════════════════════════════════════════════════

export interface Resource extends BaseEntity {
  topicId: string;
  roadmapId: string;
  type: ResourceType;
  title: string;
  description?: string;
  url: string;
  duration?: string; // e.g., "15 min read"
  difficulty: DifficultyLevel;
  isPaid: boolean;
  thumbnailUrl?: string;
  author?: string;
  source?: string;
  tags: string[];
  rating: {
    upvotes: number;
    downvotes: number;
    averageRating: number; // 1-5
  };
  submittedBy: string; // User ID
  approved: boolean;
  approvedAt?: Date;
  approvedBy?: string; // Admin ID
}

// ═══════════════════════════════════════════════════════════════
// USER TYPES
// ═══════════════════════════════════════════════════════════════

export interface User extends BaseEntity {
  email: string;
  username: string;
  name?: string;
  avatarUrl?: string;
  bio?: string;
  twitterHandle?: string;
  githubHandle?: string;
  websiteUrl?: string;
  isVerified: boolean;
  role: UserRole;
  preferences: UserPreferences;
}

export enum UserRole {
  USER = 'user',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  CONTRIBUTOR = 'contributor',
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  emailNotifications: boolean;
  privateProfile: boolean;
  showStreak: boolean;
}

// ═══════════════════════════════════════════════════════════════
// PROGRESS TYPES
// ═══════════════════════════════════════════════════════════════

export interface TopicProgress {
  topicId: string;
  completed: boolean;
  completedAt?: Date;
  timeSpent: number; // in minutes
  resourcesUsed: string[]; // Resource IDs
  attachedNotes?: string;
}

export interface LevelProgress {
  levelId: string;
  completedTopics: number;
  totalTopics: number;
  completionPercentage: number;
  startedAt?: Date;
  completedAt?: Date;
}

export interface RoadmapProgress extends BaseEntity {
  userId: string;
  roadmapId: string;
  startedAt: Date;
  completedAt?: Date;
  completionPercentage: number;
  levelProgress: LevelProgress[];
  topicProgress: TopicProgress[];
  totalTimeSpent: number; // in minutes
  currentStreak: number; // consecutive days
  longestStreak: number;
  lastActivityAt: Date;
}

export interface UserStats {
  userId: string;
  totalRoadmapsStarted: number;
  totalRoadmapsCompleted: number;
  totalTopicsCompleted: number;
  totalTimeSpent: number; // in hours
  averageCompletionRate: number; // percentage
  currentStreak: number;
  longestStreak: number;
  lastActivity: Date;
}

// ═══════════════════════════════════════════════════════════════
// ACHIEVEMENT & GAMIFICATION TYPES
// ═══════════════════════════════════════════════════════════════

export interface Achievement extends BaseEntity {
  userId: string;
  type: AchievementType;
  roadmapId?: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  points: number;
}

export interface Leaderboard {
  userId: string;
  username: string;
  avatarUrl?: string;
  rank: number;
  points: number;
  completedRoadmaps: number;
  streak: number;
}

// ═══════════════════════════════════════════════════════════════
// BOOKMARK & COLLECTION TYPES
// ═══════════════════════════════════════════════════════════════

export interface Bookmark extends BaseEntity {
  userId: string;
  resourceId: string;
  collectionId?: string; // Optional: organize bookmarks
  notes?: string;
}

export interface ResourceCollection extends BaseEntity {
  userId: string;
  name: string;
  description?: string;
  resources: string[]; // Resource IDs
  isPublic: boolean;
  tags: string[];
}

// ═══════════════════════════════════════════════════════════════
// DISCUSSION & COMMUNITY TYPES
// ═══════════════════════════════════════════════════════════════

export interface Discussion extends BaseEntity {
  topicId: string;
  userId: string;
  parentId?: string; // For nested discussions
  title: string;
  content: string;
  replies: string[]; // Discussion IDs
  upvotes: number;
  views: number;
  resolved: boolean;
  tags: string[];
}

export interface Comment extends BaseEntity {
  discussionId: string;
  userId: string;
  content: string;
  upvotes: number;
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
  requestId?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

// ═══════════════════════════════════════════════════════════════
// SEARCH & FILTER TYPES
// ═══════════════════════════════════════════════════════════════

export interface SearchQuery {
  q: string;
  type?: 'roadmap' | 'topic' | 'resource';
  difficulty?: DifficultyLevel;
  resourceType?: ResourceType;
  tag?: string;
  limit?: number;
  offset?: number;
}

export interface FilterOptions {
  difficulty: DifficultyLevel[];
  resourceType: ResourceType[];
  tags: string[];
  isPaid?: boolean;
  ratingMin?: number;
}

// ═══════════════════════════════════════════════════════════════
// ACTIVITY & ANALYTICS TYPES
// ═══════════════════════════════════════════════════════════════

export interface Activity {
  id: string;
  userId: string;
  type: ActivityType;
  roadmapId?: string;
  topicId?: string;
  metadata?: Record<string, unknown>;
  timestamp: Date;
}

export enum ActivityType {
  ROADMAP_STARTED = 'roadmap_started',
  ROADMAP_COMPLETED = 'roadmap_completed',
  TOPIC_COMPLETED = 'topic_completed',
  RESOURCE_VIEWED = 'resource_viewed',
  RESOURCE_UPVOTED = 'resource_upvoted',
  DISCUSSION_POSTED = 'discussion_posted',
  ACHIEVEMENT_UNLOCKED = 'achievement_unlocked',
}

export interface Analytics {
  date: Date;
  roadmapId: string;
  newUsers: number;
  activeUsers: number;
  completions: number;
  averageTimeSpent: number;
  topicsCompletedCount: number;
}

// ═══════════════════════════════════════════════════════════════
// REACT COMPONENT PROP TYPES
// ═══════════════════════════════════════════════════════════════

export interface RoadmapGridProps {
  roadmaps: Roadmap[];
  loading?: boolean;
  onSelectRoadmap: (roadmap: Roadmap) => void;
}

export interface ProgressTrackerProps {
  userId: string;
  roadmapId: string;
  onProgressUpdate: (progress: RoadmapProgress) => void;
  showDetails?: boolean;
}

export interface TopicCardProps {
  topic: RoadmapTopic;
  progress?: TopicProgress;
  onComplete: (topicId: string) => void;
  onResourceClick: (resource: Resource) => void;
}

export interface RoadmapLevelProps {
  level: RoadmapLevel;
  progress?: LevelProgress;
  onTopicComplete: (topicId: string) => void;
  expanded?: boolean;
  onExpand?: (expanded: boolean) => void;
}
