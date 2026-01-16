# Quick Start Guide - TradeMap Roadmaps

## 🎬 Demo Flow (2 minutes)

### Step 1: Start Dev Server
```bash
npm run dev
# Waits for: "✓ Ready in X.Xs"
# Then navigate to http://localhost:3000
```

### Step 2: View Interactive Roadmap
```
Home → Dashboard → "View Roadmap" button → /roadmap/pse
```

### Step 3: Explore a Module
```
Click any blue/purple node in the graph
→ Slide-in panel appears on the right
→ See description, time, difficulty, prerequisites
→ See linked resources
→ "Mark as Complete" button ready for Firestore
```

### Step 4: Browse Resources
```
Top Navigation → "Resources" → /resources
Search: "candlestick"
Filter Type: [Video]
Filter Category: [All]
→ View matching resources with ratings
```

---

## 📍 URL Quick Links

| Page | URL | What You'll See |
|------|-----|-----------------|
| **Home** | `http://localhost:3000` | Landing page with 3 roadmap previews |
| **PSE Roadmap** | `http://localhost:3000/roadmap/pse` | 15-node interactive graph (stocks) |
| **Forex Roadmap** | `http://localhost:3000/roadmap/forex` | 15-node interactive graph (currencies) |
| **Crypto Roadmap** | `http://localhost:3000/roadmap/crypto` | 15-node interactive graph (blockchain) |
| **Resources** | `http://localhost:3000/resources` | Searchable resource library |
| **Dashboard** | `http://localhost:3000/dashboard` | User dashboard (requires auth) |

---

## 🎮 Interactive Elements

### Roadmap Viewer
```
Mouse/Touch Action          → Result
─────────────────────────────────────────────
Click a node               → Details panel slides in
Drag background            → Pan the graph
Mouse wheel / Pinch        → Zoom in/out
Click [+] / [-] buttons    → Zoom controls
Click minimap              → Jump to area
Click X on details panel   → Close details
```

### Node Color Meanings
```
🟢 Green/Emerald    = Completed ✓
🔵 Blue             = Currently selected / viewing
⚫ Gray/Slate       = Locked (needs prerequisites)
🟣 Purple/Indigo    = Available to start
```

### Resources Page
```
Search bar                 → Find by title or description
Type filter buttons        → Video, Article, Course, Tool
Category filter buttons    → PSE, Forex, Crypto, Psychology
Resource cards            → Click "View Resource" for link
Star ratings              → 4.4-4.9 average rating
```

---

## 🗂️ Project Structure (What You Need to Know)

```
src/
├── app/
│   ├── roadmap/
│   │   └── [id]/page.tsx           ← YOU ARE HERE (Dynamic route)
│   │       Shows: Interactive roadmap based on ?id=pse|forex|crypto
│   │
│   └── resources/
│       └── page.tsx                ← Resource library with search
│           Shows: Cards with filter options
│
├── components/
│   └── roadmap/
│       ├── RoadmapViewer.tsx       ← ReactFlow container
│       │   Logic: Handles nodes, edges, zoom, pan
│       │
│       ├── RoadmapNode.tsx         ← Visual node component
│       │   Logic: Shows icon, title, time; color based on state
│       │
│       └── NodeDetailsPanel.tsx    ← Right sidebar
│           Logic: Shows full module info when clicked
│
└── lib/
    └── roadmapData.ts              ← All module data
        Contains: 3 roadmaps × 15 modules each
        Structure: { id, title, nodes[], prerequisites }
```

---

## 🔧 Making Changes

### Add a New Module to PSE Roadmap
```typescript
// src/lib/roadmapData.ts

// Find: PSE roadmap nodes array
nodes: [
  { id: 'pse-1', ... },
  { id: 'pse-2', ... },
  // ADD NEW ONE HERE:
  {
    id: 'pse-16',
    title: 'New Module Title',
    description: 'What you\'ll learn...',
    position: { x: 800, y: 0 },      // X, Y coordinates on graph
    prerequisites: ['pse-15'],         // Which modules must be done first
    resources: ['res-id-1'],           // Links to resources
    estimatedTime: '4 hours',
    difficulty: 'intermediate'         // beginner|intermediate|advanced
  }
]

// Changes auto-save → Dev server recompiles → Refresh browser
```

### Change Node Colors/Styles
```typescript
// src/components/roadmap/RoadmapNode.tsx

// Find: getNodeColor() function
const getNodeColor = () => {
  if (data.isCompleted) return 'from-green-400 to-emerald-500';  // ← Change here
  if (data.isLocked) return 'from-gray-400 to-slate-500';        // ← Or here
  if (data.isSelected) return 'from-blue-400 to-blue-600';       // ← Or here
  return 'from-indigo-400 to-purple-500';                        // ← Or here
};
```

### Update Resources
```typescript
// src/lib/roadmapData.ts

// Find: resourcesData array
export const resourcesData: Resource[] = [
  {
    id: 'res-1',
    title: 'Resource Title',
    type: 'video',              // video|article|course|tool
    url: 'https://example.com',
    difficulty: 'beginner',     // beginner|intermediate|advanced
    category: 'PSE',            // PSE|Forex|Crypto|Psychology
    ratings: 4.8,
    reviews: 234
  }
]
```

---

## 🐛 Common Issues & Fixes

### Issue: "Cannot find module 'roadmapData'"
```
✅ Solution: Check import path
import { roadmapsData } from '@/lib/roadmapData';
//                                  ↑ double-check spelling
```

### Issue: Node details don't open
```
✅ Check: RoadmapViewer.tsx has onNodeClick handler
✅ Check: NodeDetailsPanel.tsx is imported
✅ Check: selectedNodeId state is being set
```

### Issue: Resources page shows no results
```
✅ Check: resourcesData is exported in roadmapData.ts
✅ Check: Filter values match resource categories
✅ Check: Search term is in title or description
```

### Issue: Animations feel slow
```
✅ Adjust: In components, change transition={{ delay: 0.1 }}
✅ Adjust: Framer Motion spring stiffness values
✅ Check: Browser dev tools Performance tab
```

---

## 📊 Data Hierarchy

```
roadmapsData: Roadmap[]
├── Roadmap #1 (PSE)
│   ├── Node 1 (Understanding PSE)
│   ├── Node 2 (Opening Account) ← Requires Node 1
│   ├── Node 3 (Reading Charts) ← Requires Node 2
│   ├── ...
│   └── Node 15 (Trading Psychology)
│
├── Roadmap #2 (Forex)
│   ├── Node 1-15 (Similar structure)
│   └── ...
│
└── Roadmap #3 (Crypto)
    ├── Node 1-15 (Similar structure)
    └── ...

resourcesData: Resource[]
├── Resource 1 (PSE Basics Video)
├── Resource 2 (Candlestick Patterns)
└── ... 10+ total
```

---

## 🔮 Next: Firebase Integration

Once Firebase is set up, these features unlock:

```javascript
// Save user's progress
firestore.collection('users').doc(userId)
  .collection('roadmaps').doc('pse')
  .set({ completedNodes: ['pse-1', 'pse-2', ...] })

// Fetch progress
const progress = await firestore
  .collection('users').doc(userId)
  .collection('roadmaps').doc('pse')
  .get()

// Calculate stats
const completed = progress.completedNodes.length
const percentage = (completed / 15) * 100
```

---

## 📖 Understanding ReactFlow

**What is it?**
Library for building node-based interfaces (like diagram editors)

**How we use it:**
1. Convert module data → ReactFlow nodes
2. Convert prerequisites → ReactFlow edges (lines)
3. User interaction → Select node → Show details
4. Visual states → Colors show completed/locked/available

**Key files:**
- `RoadmapViewer.tsx` - Container component
- `RoadmapNode.tsx` - Custom node appearance
- `NodeDetailsPanel.tsx` - Details when clicked

**To learn more:**
https://reactflow.dev - Official documentation

---

## ✅ Checklist for Demos

- [ ] Dev server running (`npm run dev`)
- [ ] No console errors (F12 → Console tab)
- [ ] Can click nodes (shows details)
- [ ] Can search resources
- [ ] Can filter by difficulty
- [ ] Dark mode works (toggle in browser settings)
- [ ] Mobile view works (F12 → Toggle device toolbar)

---

## 🎯 Key Files to Know

| File | Purpose | Lines |
|------|---------|-------|
| `roadmap/[id]/page.tsx` | Route handler for `/roadmap/pse` etc | 150 |
| `RoadmapViewer.tsx` | Main graph component | 130 |
| `RoadmapNode.tsx` | Visual node styling | 80 |
| `NodeDetailsPanel.tsx` | Right sidebar | 130 |
| `roadmapData.ts` | All 45 modules + resources | 600 |
| `resources/page.tsx` | Resource library page | 160 |

---

## 💬 Questions?

```
Q: How do I add a new roadmap (like "Options Trading")?
A: Create a new object in roadmapsData array with 15 nodes

Q: How do I change the layout of the graph?
A: Update position: { x: 0, y: 0 } values in nodes

Q: How do I add prerequisites?
A: Add node IDs to prerequisites: ['pse-1', 'pse-2'] array

Q: How do I connect to real database?
A: Replace roadmapsData import with Firestore query (after Firebase setup)

Q: How do I add user progress?
A: Track completedNodeIds from Firestore after auth
```

---

## 🚀 You're All Set!

Everything is ready to:
1. ✅ Demo to stakeholders
2. ✅ Get user feedback
3. ✅ Make refinements
4. ✅ Add Firebase integration
5. ✅ Go live!

Happy exploring! 🎉

