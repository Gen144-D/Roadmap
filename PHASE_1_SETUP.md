# Phase 1: Environment Setup & Deployment Guide

## Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- MongoDB Atlas account (or local MongoDB)
- Redis (optional, for caching - can use Upstash)

---

## Step 1: Install Required Dependencies

```bash
npm install pg mongodb redis ioredis next-auth sonner zod
npm install -D @types/pg
```

---

## Step 2: Environment Variables

Create `.env.local`:

```env
# Database - PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/trademap

# Database - MongoDB
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=trademap

# Redis (Optional)
REDIS_URL=redis://localhost:6379
UPSTASH_REDIS_REST_URL=https://XXX.upstash.io
UPSTASH_REDIS_REST_TOKEN=XXX

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=YOUR_ANALYTICS_ID
```

---

## Step 3: Initialize PostgreSQL Database

### Using SQL (Direct):

```bash
psql -U postgres -d trademap < scripts/init-postgres.sql
```

### Or using a migration tool (Prisma):

```bash
npx prisma init
npx prisma migrate dev --name init
```

**Script: `scripts/init-postgres.sql`**

```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar VARCHAR(500),
  bio TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create user_progress table
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  roadmap_id VARCHAR(255) NOT NULL,
  completed_topics JSONB DEFAULT '[]',
  progress_percentage FLOAT DEFAULT 0,
  total_time_spent INTEGER DEFAULT 0, -- in minutes
  last_accessed TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, roadmap_id)
);

-- Create bookmarks table
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  roadmap_id VARCHAR(255) NOT NULL,
  topic_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, roadmap_id, topic_id)
);

-- Create indexes for performance
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_roadmap_id ON user_progress(roadmap_id);
CREATE INDEX idx_bookmarks_user_id ON bookmarks(user_id);
CREATE TEXT INDEX idx_users_email ON users USING gin(email);
```

---

## Step 4: Seed MongoDB with Roadmap Data

Create `scripts/seed-mongodb.js`:

```javascript
import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB || 'trademap';

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    
    // Clear existing data
    await db.collection('roadmaps').deleteMany({});
    
    // Seed roadmaps
    const roadmaps = [
      {
        _id: 'pse',
        title: 'PSE Trading Masterclass',
        description: 'Master Philippine Stock Exchange Trading',
        // ... full roadmap data
      },
      {
        _id: 'forex',
        title: 'Forex Trading Mastery',
        description: 'Complete Currency Trading Guide',
        // ... full roadmap data
      },
      // ... more roadmaps
    ];
    
    await db.collection('roadmaps').insertMany(roadmaps);
    console.log('✅ Database seeded successfully');
  } finally {
    await client.close();
  }
}

seedDatabase().catch(console.error);
```

Run: `node scripts/seed-mongodb.js`

---

## Step 5: Testing Phase 1 APIs

### Test Roadmaps Endpoint:
```bash
curl http://localhost:3000/api/roadmaps
```

### Test Specific Roadmap:
```bash
curl http://localhost:3000/api/roadmaps/pse
```

### Test Progress Save:
```bash
curl -X POST http://localhost:3000/api/progress \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test-user-123",
    "roadmapId": "pse",
    "topicId": "node-1",
    "timeSpent": 15
  }'
```

---

## Step 6: Deployment Strategy

### Option 1: Vercel (Recommended)
```bash
vercel env add DATABASE_URL
vercel env add MONGODB_URI
vercel deploy
```

### Option 2: Self-Hosted (DigitalOcean, AWS, Render)
```bash
npm run build
npm run start
```

---

## Performance Checklist

- [ ] API response time < 200ms (measure with Lighthouse)
- [ ] Database queries optimized with indexes
- [ ] Cache headers configured (s-maxage, stale-while-revalidate)
- [ ] Code splitting implemented for lazy loading
- [ ] Images optimized with Next.js Image component
- [ ] Security headers configured in middleware
- [ ] Rate limiting configured for API routes
- [ ] Error boundaries added to components
- [ ] Loading states implemented for all async operations
- [ ] TypeScript strict mode enabled

---

## Monitoring & Analytics

### Key Metrics to Track:
1. API Response Times
2. Database Query Performance
3. User Progress Completion Rates
4. Most/Least Popular Topics
5. Resource Click-Through Rates
6. Time Spent per Topic

### Tools:
- Vercel Analytics
- DataDog or New Relic for APM
- Sentry for error tracking
- PostHog for feature analytics

---

## Next Steps (Phase 2):

1. ✅ Phase 1: Foundation (✓ Complete)
2. → Phase 2: Interactive Features
   - User authentication
   - Bookmark functionality
   - Search and filters
   - Animations and transitions
3. → Phase 3: Backend Integration
   - Database schema optimization
   - Caching strategies
   - API optimization
4. → Phase 4: Polish & Optimization
   - SEO implementation
   - Mobile optimization
   - Performance tuning
   - Accessibility compliance

