# TradeMap → Roadmap.sh Platform: Week 1-2 Complete Setup

## 🎯 Objective
Transform your existing TradeMap into a production-grade, roadmap.sh-style learning platform with:
- ✅ Enterprise architecture (Next.js 14 + TypeScript)
- ✅ Modular component system
- ✅ Scalable database design
- ✅ Community-first features
- ✅ Performance optimized

---

## 📝 Quick Setup Instructions

### Step 1: Backup Current Project (5 min)
```bash
# Create a backup branch
git checkout -b feature/roadmap-sh-migration
git add .
git commit -m "Current working state before migration"
```

### Step 2: Copy New Files to Your Project (10 min)

Files already created for you:
```
✅ ROADMAP_SH_ARCHITECTURE.md        # Architecture decisions
✅ next.config.roadmapsh.ts          # Enhanced Next.js config
✅ src/types/roadmapsh.ts            # Complete type system
✅ src/components/layout/Header.roadmapsh.tsx
✅ src/components/layout/Footer.roadmapsh.tsx
✅ src/components/layout/MainLayout.roadmapsh.tsx
✅ src/components/roadmap/RoadmapGrid.roadmapsh.tsx
```

### Step 3: Install Additional Dependencies (5 min)
```bash
npm install \
  next-auth \
  @hookform/resolvers \
  react-hook-form \
  zod \
  zustand \
  swr \
  date-fns \
  clsx \
  tailwind-merge
```

### Step 4: Create Environment Variables (.env.local)
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/trademap
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/trademap
REDIS_URL=redis://localhost:6379

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=$(openssl rand -base64 32)

# API
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1

# Analytics (optional)
NEXT_PUBLIC_VERCEL_ENV=development
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

---

## 📂 File Organization Strategy

### Current Structure → New Structure

**Before (Monolithic):**
```
src/
├── components/
│   ├── Navigation.tsx
│   ├── landing/
│   │   └── Hero.tsx
│   ├── roadmap/
│   │   └── AdvancedRoadmapViewer.tsx  # 400+ lines, everything inside
│   └── ...
```

**After (Modular):**
```
src/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx          # Homepage
│   │   └── layout.tsx        # Marketing layout
│   ├── roadmaps/
│   │   ├── page.tsx          # List all roadmaps
│   │   └── [slug]/
│   │       ├── page.tsx      # Roadmap detail
│   │       └── [level]/
│   │           └── page.tsx  # Level detail
│   └── api/v1/...            # API routes
├── components/
│   ├── ui/                   # Atomic components
│   ├── roadmap/              # Feature components
│   └── layout/               # Shell components
├── lib/
│   ├── db/                   # Database services
│   ├── hooks/                # React hooks
│   └── utils/                # Helper functions
└── types/
    └── roadmapsh.ts          # Type definitions
```

**Benefits:**
- 🎯 Clear separation of concerns
- 📦 Easier code splitting
- 👥 Better team collaboration
- 🔧 Simpler testing and debugging
- 📈 Scalable to 1000+ files

---

## 🔧 Migration Checklist

### Phase 1: Setup (Week 1, Days 1-2)
- [ ] Backup current project to git
- [ ] Copy new files from Week 1-2 bundle
- [ ] Update `package.json` with new dependencies
- [ ] Update `.env.local` with all environment variables
- [ ] Test: `npm run dev` should work without errors
- [ ] Verify TypeScript compilation: `npm run build`

### Phase 2: Component Migration (Week 1, Days 3-5)
- [ ] Replace `Navigation.tsx` → Import `Header.roadmapsh.tsx`
- [ ] Create new `app/` directory structure
- [ ] Convert `page.tsx` routes to new App Router format
- [ ] Move `AdvancedRoadmapViewer.tsx` → `components/roadmap/RoadmapViewer.tsx`
- [ ] Create `RoadmapLevel.tsx` component (modular)
- [ ] Create `TopicCard.tsx` component (modular)
- [ ] Test all components render correctly

### Phase 3: Database Setup (Week 2, Days 1-3)
- [ ] Set up PostgreSQL instance (local or cloud)
- [ ] Set up MongoDB instance (local or MongoDB Atlas)
- [ ] Create database schemas (see SQL scripts below)
- [ ] Implement `src/lib/db/postgres.ts` service
- [ ] Implement `src/lib/db/mongodb.ts` service
- [ ] Create seed data script
- [ ] Test database connections

### Phase 4: API Routes (Week 2, Days 4-5)
- [ ] Create `src/app/api/v1/roadmaps/route.ts`
- [ ] Create `src/app/api/v1/roadmaps/[id]/route.ts`
- [ ] Create `src/app/api/v1/progress/route.ts`
- [ ] Create `src/app/api/v1/resources/route.ts`
- [ ] Test all endpoints with curl or Postman
- [ ] Add error handling and validation

### Phase 5: Frontend Integration (Week 2, Days 6-7)
- [ ] Create homepage with `RoadmapGrid`
- [ ] Create roadmaps listing page
- [ ] Create roadmap detail page with viewer
- [ ] Integrate progress tracking
- [ ] Test all user flows end-to-end

---

## 💾 Database Setup SQL Scripts

### PostgreSQL Initialization

```sql
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP,
  is_verified BOOLEAN DEFAULT false,
  role VARCHAR(50) DEFAULT 'user',
  CONSTRAINT email_format CHECK (email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  roadmap_id VARCHAR(100) NOT NULL,
  started_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  completion_percentage INTEGER DEFAULT 0 CHECK (completion_percentage >= 0 AND completion_percentage <= 100),
  total_time_spent INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_activity_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, roadmap_id),
  CONSTRAINT valid_percentage CHECK (completion_percentage >= 0 AND completion_percentage <= 100)
);

-- Create topic_progress table
CREATE TABLE IF NOT EXISTS topic_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id VARCHAR(100) NOT NULL,
  roadmap_id VARCHAR(100) NOT NULL,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP,
  time_spent INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, topic_id, roadmap_id)
);

-- Create bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resource_id VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, resource_id)
);

-- Create achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_type VARCHAR(50) NOT NULL,
  roadmap_id VARCHAR(100),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(255),
  points INTEGER DEFAULT 0,
  unlocked_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create discussions table
CREATE TABLE IF NOT EXISTS discussions (
  id SERIAL PRIMARY KEY,
  topic_id VARCHAR(100) NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id INTEGER REFERENCES discussions(id) ON DELETE CASCADE,
  title VARCHAR(255),
  content TEXT NOT NULL,
  upvotes INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  resolved BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_roadmap_id ON user_progress(roadmap_id);
CREATE INDEX idx_topic_progress_user_id ON topic_progress(user_id);
CREATE INDEX idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX idx_achievements_user_id ON achievements(user_id);
CREATE INDEX idx_discussions_topic_id ON discussions(topic_id);
CREATE INDEX idx_discussions_user_id ON discussions(user_id);

-- Log successful setup
SELECT 'PostgreSQL setup complete!' as status;
```

Save as: `scripts/init-postgres.sql`

Run with:
```bash
psql -U postgres -d trademap -f scripts/init-postgres.sql
```

### MongoDB Initialization

```javascript
// scripts/seed-mongo.js
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/trademap';

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    const db = client.db('trademap');

    console.log('🗄️ Seeding MongoDB...');

    // Create collections
    await db.createCollection('roadmaps').catch(() => {});
    await db.createCollection('resources').catch(() => {});
    await db.createCollection('roadmap_stats').catch(() => {});

    // Create indexes
    await db.collection('roadmaps').createIndex({ slug: 1 }, { unique: true });
    await db.collection('resources').createIndex({ topicId: 1, roadmapId: 1 });
    await db.collection('resources').createIndex({ 'rating.upvotes': -1 });
    await db.collection('roadmap_stats').createIndex({ roadmapId: 1 }, { unique: true });

    // Seed sample roadmaps
    const roadmaps = [
      {
        _id: 'forex-trading',
        slug: 'forex-trading',
        title: 'Forex Trading Roadmap',
        description: 'Complete guide from fundamentals to advanced strategies',
        difficulty: 'intermediate',
        estimatedCompletionDays: 90,
        levels: [],
        tags: ['trading', 'forex', 'finance'],
        stats: {
          totalUsers: 0,
          completedByUsers: 0,
          popularity: 85,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: 'stock-trading',
        slug: 'stock-trading',
        title: 'Stock Trading Roadmap',
        description: 'Learn stock market trading fundamentals and strategies',
        difficulty: 'beginner',
        estimatedCompletionDays: 60,
        levels: [],
        tags: ['trading', 'stocks', 'finance'],
        stats: {
          totalUsers: 0,
          completedByUsers: 0,
          popularity: 78,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await db.collection('roadmaps').insertMany(roadmaps);

    console.log('✅ MongoDB seeding complete!');
    console.log(`✅ Created ${roadmaps.length} roadmaps`);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await client.close();
  }
}

seedDatabase();
```

Run with:
```bash
node scripts/seed-mongo.js
```

---

## 📊 Performance Targets (Week 1-2)

| Metric | Target | Current | Status |
|--------|--------|---------|--------|
| **Build Time** | < 30s | ? | 📊 |
| **Dev Server Start** | < 5s | ? | 📊 |
| **First Contentful Paint** | < 1.5s | ? | 📊 |
| **Lighthouse Score** | 90+ | ? | 📊 |
| **Bundle Size** | < 100KB | ? | 📊 |
| **API Response Time** | < 100ms | ? | 📊 |

---

## 🧪 Testing Checklist

### Manual Testing
- [ ] Dev server starts without errors
- [ ] Homepage renders correctly
- [ ] Navigation links work
- [ ] Roadmap grid displays properly
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Dark/light theme toggle works
- [ ] Footer links functional

### Automated Testing
```bash
# Type checking
npm run build

# ESLint
npm run lint

# Unit tests (setup in Week 2)
npm test

# E2E tests (setup in Week 3)
npm run test:e2e
```

---

## 🚀 Local Development Commands

```bash
# Start development server with hot reload
npm run dev
# 👉 Visit http://localhost:3000

# Build for production
npm run build

# Start production server
npm start

# Lint and fix code
npm run lint -- --fix

# Type check
npm run type-check

# Format code with Prettier
npm run format

# Database operations
npm run db:setup         # Initialize databases
npm run db:seed          # Seed sample data
npm run db:migrate       # Run migrations
```

---

## 📖 File Reference Guide

### Key Files to Review

| File | Purpose | LOC |
|------|---------|-----|
| `ROADMAP_SH_ARCHITECTURE.md` | Architecture decisions | 200+ |
| `next.config.roadmapsh.ts` | Next.js optimization config | 150+ |
| `src/types/roadmapsh.ts` | Complete type system | 400+ |
| `src/components/layout/*.tsx` | Layout components | 300+ |
| `src/components/roadmap/RoadmapGrid.roadmapsh.tsx` | Grid display | 200+ |

### Import Examples

```typescript
// ✅ Correct imports
import type { Roadmap, RoadmapProgress } from '@/types/roadmapsh';
import { RoadmapGrid } from '@/components/roadmap/RoadmapGrid.roadmapsh';
import { MainLayout } from '@/components/layout/MainLayout.roadmapsh';

// ❌ Old imports (deprecated)
// import RoadmapViewer from '@/components/RoadmapViewer';
```

---

## ⚡ Next Steps After Week 1-2

### Week 3-4: Core Components
- [ ] Convert old components to new architecture
- [ ] Implement progress tracking UI
- [ ] Build topic detail pages
- [ ] Add resource attachment system

### Week 5-6: Backend Integration
- [ ] Connect frontend to API routes
- [ ] Implement user authentication
- [ ] Build dashboard
- [ ] Add data persistence

### Week 7-8: Community Features
- [ ] Discussion/comments system
- [ ] Resource upvoting
- [ ] User profiles
- [ ] Leaderboard

---

## 📞 Troubleshooting

### "Cannot find module" errors
```bash
# Clear Next.js cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### Port 3000 already in use
```bash
# Kill process on port 3000
# On Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# On macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Database connection failures
```bash
# Check environment variables
cat .env.local

# Test database connections
npm run db:test

# Check if PostgreSQL is running
psql -U postgres -d trademap -c "SELECT 1;"
```

---

## 🎉 Success Criteria

After Week 1-2, you should have:
- ✅ Modern Next.js 14 project structure
- ✅ TypeScript strict mode enabled
- ✅ Production-ready component architecture
- ✅ Database schemas designed and created
- ✅ API route structure ready for implementation
- ✅ Zero build errors
- ✅ All tests passing
- ✅ Ready to move to Week 3 (Core Components)

**Estimated Completion Time: 10-12 hours**

---

## 📚 Additional Resources

- [Next.js 14 Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/14/tutorial.html)
- [MongoDB Docs](https://docs.mongodb.com/)
- [roadmap.sh Source Code](https://github.com/iamgini/roadmap.sh)

