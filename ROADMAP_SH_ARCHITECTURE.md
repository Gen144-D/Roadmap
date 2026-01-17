# TradeMap → Roadmap.sh Architecture Migration

## 🎯 Strategic Alignment with roadmap.sh

### Why This Approach?
- **347K GitHub stars** - Proven architecture at scale
- **2.1M registered users** - Production-tested
- **Community-first model** - Sustainable growth
- **Next.js foundation** - Your current tech stack

### Key Differences from Current Setup

| Aspect | Current TradeMap | Roadmap.sh Model |
|--------|-----------------|-----------------|
| **Component Structure** | Monolithic RoadmapViewer | Modular, composable components |
| **Routing** | Single roadmap view | File-based routing per roadmap |
| **Data Storage** | In-code JSON | MongoDB + PostgreSQL hybrid |
| **Content Updates** | Manual code changes | Git-based workflows |
| **Community** | No contribution path | Open-source contribution model |
| **Performance** | Landing page + single view | Optimized per-route ISR |

---

## 📂 Enhanced Project Structure (Week 1-2)

```
src/
├── app/                              # Next.js 14 App Router
│   ├── (marketing)/                  # Grouping for public pages
│   │   ├── page.tsx                  # Homepage
│   │   ├── layout.tsx
│   │   ├── getting-started/
│   │   │   └── page.tsx
│   │   └── about/
│   │       └── page.tsx
│   ├── roadmaps/                     # All roadmaps listing
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── [slug]/                   # Dynamic roadmap routes
│   │       ├── page.tsx              # Roadmap overview
│   │       ├── layout.tsx
│   │       └── [level]/              # Level detail pages
│   │           ├── page.tsx
│   │           └── layout.tsx
│   ├── dashboard/                    # Auth-protected
│   │   ├── page.tsx                  # User dashboard
│   │   ├── layout.tsx
│   │   ├── progress/
│   │   │   └── page.tsx
│   │   └── bookmarks/
│   │       └── page.tsx
│   ├── api/                          # Backend routes
│   │   ├── v1/
│   │   │   ├── roadmaps/
│   │   │   │   ├── route.ts          # GET /api/v1/roadmaps
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── progress/
│   │   │   │   └── route.ts
│   │   │   └── resources/
│   │   │       └── route.ts
│   │   └── auth/
│   │       ├── [...nextauth]/
│   │       │   └── route.ts
│   │       └── callback/
│   │           └── route.ts
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Root page
│   └── globals.css                   # Global styles
│
├── components/
│   ├── ui/                           # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── progress-bar.tsx
│   │   └── tabs.tsx
│   ├── roadmap/
│   │   ├── RoadmapGrid.tsx           # NEW: Grid view of roadmaps
│   │   ├── RoadmapHeader.tsx         # NEW: Roadmap title + metadata
│   │   ├── RoadmapLevel.tsx          # UPDATED: Improved component
│   │   ├── LevelCard.tsx             # NEW: Individual level card
│   │   ├── TopicNode.tsx             # NEW: Topic node component
│   │   ├── ProgressOverlay.tsx       # NEW: Progress visualization
│   │   └── ResourceList.tsx          # NEW: Resources for topic
│   ├── layout/
│   │   ├── Header.tsx                # Site header with nav
│   │   ├── Footer.tsx                # Site footer
│   │   ├── Sidebar.tsx               # Mobile sidebar
│   │   ├── Navbar.tsx                # Top navigation
│   │   └── MainLayout.tsx            # Layout wrapper
│   └── shared/
│       ├── SearchBar.tsx
│       ├── ThemeToggle.tsx
│       ├── AuthButton.tsx
│       └── Loading.tsx
│
├── lib/
│   ├── db/
│   │   ├── mongodb.ts                # MongoDB service
│   │   ├── postgres.ts               # PostgreSQL service
│   │   └── redis.ts                  # Redis client
│   ├── api/
│   │   ├── fetch-wrapper.ts          # Typed fetch helper
│   │   └── error-handler.ts
│   ├── utils/
│   │   ├── progress-calculator.ts    # Progress math
│   │   ├── roadmap-parser.ts         # Parse roadmap data
│   │   ├── seo-generator.ts          # Meta tag generation
│   │   └── cn.ts                     # Class name utility
│   ├── hooks/
│   │   ├── useProgress.ts            # Progress state hook
│   │   ├── useRoadmap.ts             # Roadmap data hook
│   │   ├── useLocalStorage.ts        # Local storage hook
│   │   └── useAuth.ts                # Auth state hook
│   └── types/
│       ├── roadmap.ts                # Roadmap types
│       ├── progress.ts               # Progress types
│       ├── api.ts                    # API types
│       └── user.ts                   # User types
│
├── storage/
│   ├── roadmaps/
│   │   ├── forex-trading.json        # Forex roadmap JSON
│   │   ├── stock-trading.json
│   │   ├── crypto-trading.json
│   │   └── schema.json               # Data schema
│   └── migration/
│       └── seed-data.ts              # Database seeding
│
├── styles/
│   ├── globals.css                   # Global styles
│   ├── variables.css                 # CSS variables
│   └── components.css                # Component styles
│
├── public/
│   ├── images/
│   │   ├── og-images/                # Social share images
│   │   └── logos/
│   └── fonts/
│
└── scripts/
    ├── generate-sitemap.js           # SEO sitemap generator
    └── seed-database.js              # Database initialization
```

---

## 🔌 Architecture Decisions

### 1. **File-Based Routing (Next.js App Router)**
- **Why**: Intuitive file structure = easier team onboarding
- **Benefit**: Automatic prefetching, ISR per route
- **Example**: `app/roadmaps/[slug]/page.tsx` → `/roadmaps/forex-trading`

### 2. **API Versioning (v1/ prefix)**
- **Why**: Future-proof for v2, v3 upgrades without breaking clients
- **Benefit**: Easy deprecation strategy, parallel versions
- **Pattern**: `/api/v1/roadmaps` → future `/api/v2/roadmaps`

### 3. **Component Folder Organization**
- **UI Components**: Reusable shadcn/ui building blocks
- **Feature Components**: Domain-specific (Roadmap, Dashboard)
- **Layout Components**: Shell/template components
- **Shared**: Cross-cutting concerns

### 4. **Database Hybrid Approach**
- **PostgreSQL**: User accounts, progress, analytics (relational)
- **MongoDB**: Roadmap content, resources (flexible schema)
- **Redis**: Session cache, real-time counters (speed)

---

## 📊 Data Flow Architecture

```
User Request
    ↓
Next.js Route Handler
    ↓
├─ Client-side: React Component + hooks
├─ API Route: /api/v1/roadmaps/[id]
│   ↓
│   └─ Database Layer
│       ├─ MongoDB (content)
│       ├─ PostgreSQL (progress)
│       └─ Redis (cache)
│
└─ ISR: Incremental Static Regeneration
    └─ Rebuild every 24h or on demand
```

---

## 🚀 Performance Strategy

| Layer | Optimization | Target |
|-------|-------------|--------|
| **Content** | ISR 24h revalidation | CDN cached |
| **API** | 5min Redis cache | <100ms response |
| **Frontend** | Code splitting per route | <50KB per page |
| **Images** | WebP + Responsive | <2s LCP |
| **Overall** | Vercel Edge Functions | <1s TTFB |

---

## 🔐 Security Layers

1. **Input Validation**: Zod schemas on API routes
2. **Rate Limiting**: 100 requests/min per IP
3. **CORS**: Whitelist specific domains
4. **Auth**: NextAuth.js with OAuth
5. **Database**: Parameterized queries (no SQL injection)
6. **Secrets**: Environment variables + HashiCorp Vault

---

## 📈 Scalability Roadmap

### Phase 1: MVP (Week 1-8)
- Single-region Vercel deployment
- Basic monitoring (Sentry, LogRocket)
- PostgreSQL + MongoDB Atlas free tier

### Phase 2: Growth (Month 3)
- Multi-region Vercel
- Redis caching layer
- Database read replicas
- CDN optimization

### Phase 3: Enterprise (Month 6+)
- Self-hosted infrastructure (AWS)
- Kubernetes orchestration
- Advanced analytics (BI tool)
- Custom SLA monitoring

