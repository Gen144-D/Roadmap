# TradeMap Phase 1: Foundation Architecture
## Building a roadmap.sh-style Forex Trading Platform

### Why Next.js 14 > Astro for this use case:
1. **React Server Components** = Astro's benefits with better interactivity
2. **API Routes** = Built-in backend (no separate server needed)
3. **Incremental Static Regeneration** = SSG + SSR in one framework
4. **Streaming SSR** = Sub-second page loads
5. **Middleware** = Authentication, rate limiting at edge
6. **Vercel Integration** = Edge functions, caching strategies

---

## PHASE 1: Foundation (Current - Week 2)

### Architecture Overview
```
┌─────────────────────────────────────────────────────┐
│              Next.js 14 App Router                  │
├─────────────────────────────────────────────────────┤
│  Frontend Layer (React 19 + Server Components)      │
│  ├─ Pages (RSC for SEO)                            │
│  ├─ Islands (Interactive React Components)          │
│  └─ Layouts (Shared UI)                            │
├─────────────────────────────────────────────────────┤
│  API Layer (Route Handlers)                         │
│  ├─ /api/roadmaps                                  │
│  ├─ /api/progress                                  │
│  ├─ /api/resources                                 │
│  └─ /api/auth                                      │
├─────────────────────────────────────────────────────┤
│  Data Layer                                         │
│  ├─ PostgreSQL (Users, Progress, Structured Data)  │
│  ├─ MongoDB (Roadmap Content, Flexible Schema)     │
│  └─ Redis (Caching, Real-time Features)            │
└─────────────────────────────────────────────────────┘
```

### Deliverables for Phase 1:
1. ✅ Enhanced project structure
2. ✅ Database schemas (PostgreSQL + MongoDB)
3. ✅ Core API routes
4. ✅ Progress tracking system
5. ✅ Enhanced roadmap data model
6. ✅ Server-side caching strategy
7. ✅ Type definitions for scalability

---

## File Structure After Phase 1:
```
src/
├── app/
│   ├── api/
│   │   ├── roadmaps/
│   │   │   ├── route.ts              # GET all roadmaps
│   │   │   └── [id]/
│   │   │       └── route.ts          # GET specific roadmap
│   │   ├── progress/
│   │   │   ├── route.ts              # POST save progress
│   │   │   └── [userId]/
│   │   │       └── route.ts          # GET user progress
│   │   └── resources/
│   │       └── route.ts              # GET/POST resources
│   ├── roadmap/
│   │   └── [id]/
│   │       ├── page.tsx              # RSC page
│   │       ├── layout.tsx            # Layout
│   │       └── interactive.tsx       # Client Island
│   ├── dashboard/
│   │   └── page.tsx                  # User dashboard
│   └── layout.tsx                    # Root layout
├── components/
│   ├── roadmap/
│   │   ├── RoadmapViewer.tsx         # Main interactive component
│   │   ├── ProgressTracker.tsx       # Progress island
│   │   └── ResourcePanel.tsx         # Resources island
│   └── ui/                           # Reusable UI components
├── lib/
│   ├── db/
│   │   ├── postgres.ts               # PostgreSQL client
│   │   ├── mongodb.ts                # MongoDB client
│   │   └── redis.ts                  # Redis client
│   ├── roadmapService.ts             # Business logic
│   ├── progressService.ts            # Progress tracking
│   └── cache.ts                      # Cache strategies
├── types/
│   ├── roadmap.ts                    # Roadmap types
│   ├── progress.ts                   # Progress types
│   └── api.ts                        # API types
└── schemas/
    ├── postgres/                     # PostgreSQL schemas
    └── mongodb/                      # MongoDB schemas
```

---

## Database Schemas

### PostgreSQL (User Data)
```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User Progress
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  roadmap_id VARCHAR(255) NOT NULL,
  completed_topics JSONB DEFAULT '[]',
  progress_percentage FLOAT DEFAULT 0,
  last_accessed TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, roadmap_id)
);

-- Bookmarks
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  roadmap_id VARCHAR(255) NOT NULL,
  topic_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### MongoDB (Roadmap Content)
```javascript
// roadmaps collection
{
  _id: "pse" | "forex" | "crypto",
  title: "PSE Trading Masterclass",
  description: "...",
  subtitle: "...",
  difficulty: "Beginner → Advanced",
  totalModules: 35,
  thumbnail: "...",
  tags: ["stocks", "trading", "forex"],
  levels: [
    {
      id: "fundamentals",
      title: "Foundations",
      icon: "📚",
      description: "...",
      nodes: [
        {
          id: "node-1",
          label: "What is Trading?",
          category: "primary",
          description: "...",
          videoUrl: "...",
          resources: [
            {
              id: "res-1",
              title: "Intro to Markets",
              type: "video" | "article" | "course",
              url: "...",
              duration: "15 min",
              difficulty: "Beginner",
              upvotes: 234,
              source: "YouTube" | "Blog" | "Course",
              tags: ["fundamental", "market-basics"]
            }
          ],
          prerequisites: [],
          nextTopics: ["node-2", "node-3"]
        }
      ]
    }
  ],
  createdAt: ISODate(),
  updatedAt: ISODate()
}

// resources collection
{
  _id: ObjectId(),
  roadmapId: "forex",
  topicId: "node-1",
  title: "Understanding Currency Pairs",
  type: "article",
  url: "...",
  thumbnail: "...",
  duration: "12 min read",
  difficulty: "Beginner",
  upvotes: 456,
  downvotes: 12,
  author: "Community" | "Official",
  tags: ["forex", "fundamentals"],
  submittedBy: userId,
  approved: true,
  createdAt: ISODate(),
  updatedAt: ISODate()
}
```

---

## Key Metrics to Track:
- Progress completion rate per topic
- Time spent on each level
- Most popular resources
- User completion time benchmarks
- Topics with highest difficulty ratings
- Resource effectiveness scores

