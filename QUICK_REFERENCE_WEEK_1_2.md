# 🚀 QUICK START: Week 1-2 Complete Code Reference

## 📦 Installation & Setup (Copy-Paste Ready)

### Step 1: Install New Dependencies
```bash
npm install \
  next-auth@5.0.0 \
  @hookform/resolvers@3.3.4 \
  react-hook-form@7.51.3 \
  zod@3.22.4 \
  zustand@4.4.7 \
  swr@2.2.5 \
  date-fns@3.0.0 \
  clsx@2.1.0 \
  tailwind-merge@2.2.2 \
  lucide-react@0.336.0
```

### Step 2: Update Your package.json Scripts
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint --fix",
    "type-check": "tsc --noEmit",
    "format": "prettier --write \"**/*.{js,ts,jsx,tsx}\"",
    "db:setup": "node scripts/init-databases.js",
    "db:seed": "node scripts/seed-databases.js",
    "test": "jest",
    "test:watch": "jest --watch"
  },
  "dependencies": {
    "next": "^16.1.3",
    "react": "^19.2.3",
    "react-dom": "^19.2.3",
    "typescript": "^5.3.3"
  },
  "devDependencies": {
    "@types/node": "^20.10.6",
    "@types/react": "^18.2.47",
    "@types/react-dom": "^18.2.18",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.4.32",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.56.0",
    "eslint-config-next": "^16.1.3",
    "prettier": "^3.1.1"
  }
}
```

### Step 3: Create .env.local
```env
# PostgreSQL
DATABASE_URL=postgresql://postgres:password@localhost:5432/trademap
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=trademap

# MongoDB
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/trademap
MONGODB_DB=trademap

# Redis (optional)
REDIS_URL=redis://localhost:6379

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=$(openssl rand -base64 32)

# Public API
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=TradeMap

# Analytics (optional)
NEXT_PUBLIC_VERCEL_ENV=development
```

---

## 🗂️ File Structure to Create

### Exact Directory Layout
```bash
mkdir -p src/app/{roadmaps,dashboard,api/v1}
mkdir -p src/components/{ui,roadmap,layout,shared}
mkdir -p src/lib/{db,api,utils,hooks}
mkdir -p src/types
mkdir -p scripts
mkdir -p public/images/{og-images,logos}
```

### Files Already Created (Week 1-2)
```
✅ ROADMAP_SH_ARCHITECTURE.md
✅ next.config.roadmapsh.ts
✅ src/types/roadmapsh.ts
✅ src/components/layout/Header.roadmapsh.tsx
✅ src/components/layout/Footer.roadmapsh.tsx
✅ src/components/layout/MainLayout.roadmapsh.tsx
✅ src/components/roadmap/RoadmapGrid.roadmapsh.tsx
✅ WEEK_1_2_SETUP_GUIDE.md
```

---

## 📋 Import Cheat Sheet

### Common Imports in Your Components

```typescript
// Types - ALWAYS import from roadmapsh.ts
import type {
  Roadmap,
  RoadmapLevel,
  RoadmapTopic,
  Resource,
  User,
  RoadmapProgress,
  Achievement,
  ApiResponse,
} from '@/types/roadmapsh';

// Layout Components
import { MainLayout } from '@/components/layout/MainLayout.roadmapsh';
import Header from '@/components/layout/Header.roadmapsh';
import Footer from '@/components/layout/Footer.roadmapsh';

// Feature Components
import { RoadmapGrid } from '@/components/roadmap/RoadmapGrid.roadmapsh';

// UI Components (shadcn/ui - create these in Week 2)
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Icons
import { 
  ArrowRight, 
  Users, 
  Clock, 
  TrendingUp,
  Menu,
  Search,
  Moon,
  Sun
} from 'lucide-react';

// Utilities
import { cn } from '@/lib/utils/cn';
import { formatDate, formatDistanceToNow } from 'date-fns';
```

---

## 🎨 Component Usage Examples

### Example 1: Using MainLayout
```typescript
// app/roadmaps/page.tsx
import { MainLayout } from '@/components/layout/MainLayout.roadmapsh';
import { RoadmapGrid } from '@/components/roadmap/RoadmapGrid.roadmapsh';
import type { Roadmap } from '@/types/roadmapsh';

async function getRoadmaps(): Promise<Roadmap[]> {
  // Fetch from database or API
  return [];
}

export default async function RoadmapsPage() {
  const roadmaps = await getRoadmaps();

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold">All Roadmaps</h1>
          <p className="text-gray-600 mt-2">
            Choose a learning path and start your journey
          </p>
        </div>
        <RoadmapGrid roadmaps={roadmaps} />
      </div>
    </MainLayout>
  );
}
```

### Example 2: Creating a Page with Header & Footer
```typescript
// app/(marketing)/about/page.tsx
'use client';

import { MainLayout } from '@/components/layout/MainLayout.roadmapsh';

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">About TradeMap</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          TradeMap is a community-driven platform for learning trading...
        </p>
      </div>
    </MainLayout>
  );
}
```

### Example 3: Using Types in API Routes
```typescript
// app/api/v1/roadmaps/route.ts
import { NextRequest, NextResponse } from 'next/server';
import type { ApiResponse, Roadmap } from '@/types/roadmapsh';

export async function GET(req: NextRequest) {
  try {
    // Fetch roadmaps from database
    const roadmaps: Roadmap[] = [];

    const response: ApiResponse<Roadmap[]> = {
      success: true,
      data: roadmaps,
      timestamp: Date.now(),
    };

    return NextResponse.json(response, {
      headers: {
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch roadmaps',
      timestamp: Date.now(),
    };

    return NextResponse.json(response, { status: 500 });
  }
}
```

---

## 🗄️ Database Connection Templates

### PostgreSQL Connection
```typescript
// src/lib/db/postgres.ts
import { Pool } from 'pg';
import type { User, RoadmapProgress } from '@/types/roadmapsh';

class PostgreSQLService {
  private pool: Pool | null = null;

  async connect(): Promise<void> {
    if (this.pool) return;

    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    console.log('✅ PostgreSQL connected');
  }

  private getPool(): Pool {
    if (!this.pool) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.pool;
  }

  async getUser(userId: string): Promise<User | null> {
    const pool = this.getPool();
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    return result.rows[0] ?? null;
  }

  async getUserProgress(
    userId: string,
    roadmapId: string
  ): Promise<RoadmapProgress | null> {
    const pool = this.getPool();
    const result = await pool.query(
      `SELECT * FROM user_progress 
       WHERE user_id = $1 AND roadmap_id = $2`,
      [userId, roadmapId]
    );
    return result.rows[0] ?? null;
  }
}

export const postgresService = new PostgreSQLService();
```

### MongoDB Connection
```typescript
// src/lib/db/mongodb.ts
import { MongoClient, Db } from 'mongodb';
import type { Roadmap, Resource } from '@/types/roadmapsh';

class MongoDBService {
  private client: MongoClient | null = null;
  private db: Db | null = null;

  async connect(): Promise<void> {
    if (this.client) return;

    this.client = new MongoClient(process.env.MONGODB_URI!);
    await this.client.connect();
    this.db = this.client.db(process.env.MONGODB_DB);

    console.log('✅ MongoDB connected');
  }

  private getDb(): Db {
    if (!this.db) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db;
  }

  async getRoadmap(roadmapId: string): Promise<Roadmap | null> {
    const db = this.getDb();
    return await db.collection<Roadmap>('roadmaps').findOne({ _id: roadmapId });
  }

  async getAllRoadmaps(): Promise<Roadmap[]> {
    const db = this.getDb();
    return await db.collection<Roadmap>('roadmaps').find({}).toArray();
  }
}

export const mongoService = new MongoDBService();
```

---

## 🧩 Utility Functions

### Class Name Utility
```typescript
// src/lib/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Usage:
// const classes = cn('px-4', 'py-2', conditionalClass && 'bg-blue-500');
```

### API Fetch Wrapper
```typescript
// src/lib/api/fetch-wrapper.ts
import type { ApiResponse } from '@/types/roadmapsh';

export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
      {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      }
    );

    const data = await response.json() as ApiResponse<T>;

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: Date.now(),
    };
  }
}

// Usage:
// const response = await apiFetch<Roadmap[]>('/roadmaps');
```

---

## 🧪 Testing Your Setup

### 1. Verify Installation
```bash
npm run type-check
npm run build
```

### 2. Test Development Server
```bash
npm run dev
# Visit http://localhost:3000
# Check console for errors
```

### 3. Test Imports
Create a test file to verify all imports work:

```typescript
// test-imports.ts
// If this file compiles without errors, your setup is correct!

import type {
  Roadmap,
  RoadmapProgress,
  Resource,
  User,
} from '@/types/roadmapsh';

import { MainLayout } from '@/components/layout/MainLayout.roadmapsh';
import { RoadmapGrid } from '@/components/roadmap/RoadmapGrid.roadmapsh';
import Header from '@/components/layout/Header.roadmapsh';
import Footer from '@/components/layout/Footer.roadmapsh';

console.log('✅ All imports working!');
```

Run type check:
```bash
npx tsc --noEmit test-imports.ts
```

---

## 🎯 Next Commands to Run

```bash
# 1. Install dependencies
npm install

# 2. Type check
npm run type-check

# 3. Build project
npm run build

# 4. Start dev server
npm run dev

# 5. Visit http://localhost:3000
# Expected: Homepage with Header and Footer
```

---

## ✅ Week 1-2 Completion Checklist

- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] No TypeScript errors
- [ ] Development server starts
- [ ] Homepage renders
- [ ] Header/Footer display correctly
- [ ] Responsive design works (mobile, tablet)
- [ ] Dark mode toggle functional
- [ ] All component imports working
- [ ] Database schemas created
- [ ] Ready for Week 3 components

---

## 🆘 Troubleshooting Quick Fixes

### Issue: "Cannot find module '@/types/roadmapsh'"
```bash
# Check tsconfig.json has paths configured
# If not, add this:
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### Issue: "Tailwind styles not loading"
```bash
# Make sure globals.css imports Tailwind
@tailwind base;
@tailwind components;
@tailwind utilities;

# Check tailwind.config.js includes correct paths
content: [
  './src/app/**/*.{js,ts,jsx,tsx}',
  './src/components/**/*.{js,ts,jsx,tsx}',
]
```

### Issue: "Build fails with TypeScript errors"
```bash
# Type check to find all issues
npm run type-check

# Fix all auto-fixable issues
npm run lint -- --fix
```

---

## 📊 Performance After Week 1-2

Expected metrics:
- ✅ Build time: < 30 seconds
- ✅ Dev server start: < 5 seconds
- ✅ Hot reload: < 1 second
- ✅ Lighthouse score: 85+
- ✅ Zero TypeScript errors

---

## 🎉 Success! What's Next?

After completing Week 1-2:
1. ✅ Review `ROADMAP_SH_ARCHITECTURE.md`
2. ✅ Test all components locally
3. ✅ Commit changes: `git commit -m "Week 1-2: Project Foundation"`
4. ✅ Move to Week 3: Core Components

---

**🚀 You're ready to build the world's best trading roadmap platform!**

Total estimated time: **10-12 hours**
Current progress: **0% → 15% complete**
