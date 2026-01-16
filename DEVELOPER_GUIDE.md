# TradeMap - Quick Start Guide for Developers

## ⚡ 5-Minute Quick Start

### 1. Get the Code
```bash
# Navigate to project
cd c:\Users\admin\OneDrive\Desktop\app

# Install dependencies (already done, but just in case)
npm install
```

### 2. Set Up Environment
```bash
# Copy template
cp .env.local.example .env.local

# Edit .env.local with your Firebase credentials
# You need:
# - NEXT_PUBLIC_FIREBASE_API_KEY
# - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
# - NEXT_PUBLIC_FIREBASE_PROJECT_ID
# - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
# - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
# - NEXT_PUBLIC_FIREBASE_APP_ID
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Open in Browser
```
http://localhost:3000
```

## 📋 What's Already Done

### Pages Built (✅ Ready)
- ✅ Landing Page (`/`)
- ✅ Sign Up (`/signup`)
- ✅ Sign In (`/signin`)
- ✅ Onboarding Quiz (`/onboarding`)
- ✅ Dashboard (`/dashboard`)

### Components Built (✅ Ready)
- ✅ Navigation bar
- ✅ Hero/features sections
- ✅ Auth forms
- ✅ Quiz form
- ✅ Dashboard layout

### Infrastructure (✅ Ready)
- ✅ Firebase configuration
- ✅ Auth context
- ✅ TypeScript types
- ✅ Tailwind CSS
- ✅ Sample data

---

## 📝 Next Tasks (Pick One)

### Task 1: Interactive Roadmap Viewer (🔥 Priority 1)
**Files to Create:**
- `src/app/roadmap/[id]/page.tsx` - Roadmap page
- `src/components/roadmap/RoadmapViewer.tsx` - ReactFlow visualization
- `src/components/roadmap/NodeDetails.tsx` - Node info panel

**Steps:**
1. Install ReactFlow if needed: `npm install reactflow --legacy-peer-deps`
2. Create RoadmapViewer component using ReactFlow
3. Display nodes from roadmapData
4. Add click handlers to show node details
5. Add progress tracking (color nodes based on completion)

**Key Code:**
```tsx
import { ReactFlow, Background, Controls } from 'reactflow';
import { roadmapsData } from '@/lib/roadmapData';

export function RoadmapViewer({ roadmapId }: { roadmapId: string }) {
  const roadmap = roadmapsData.find(r => r.id === roadmapId);
  
  // Convert nodes to ReactFlow format
  const nodes = roadmap?.nodes.map(node => ({
    id: node.id,
    data: { label: node.title },
    position: node.position,
  }));
  
  return (
    <ReactFlow nodes={nodes} edges={edges}>
      <Background />
      <Controls />
    </ReactFlow>
  );
}
```

---

### Task 2: Firebase Authentication Setup (Required First)
**What to Do:**
1. Create Firebase project: https://console.firebase.google.com
2. Enable authentication methods:
   - Email/Password
   - Google OAuth
3. Copy credentials to `.env.local`
4. Create Firestore database (start in test mode)
5. Create security rules (allow authenticated users)

**Firestore Collections to Create:**
```
users/
  - {userId}/
    - email: string
    - displayName: string
    - preferences: {...}
    - createdAt: timestamp

userProgress/
  - {userId}/
    - roadmaps/
      - {roadmapId}/
        - completedNodes: []
        - progress: number

roadmaps/
  (already has sample data, seed from roadmapData.ts)

resources/
  (already has sample data, seed from roadmapData.ts)
```

---

### Task 3: Connect Database to UI (After Firebase Setup)
**Files to Update:**
- `src/context/AuthContext.tsx` - Fetch user profile
- `src/app/dashboard/page.tsx` - Display actual progress
- `src/lib/firebase.ts` - Add Firestore functions

**Key Functions to Add:**
```typescript
// Save quiz preferences
export async function saveUserPreferences(
  userId: string, 
  preferences: UserPreferences
) {
  const userDocRef = doc(db, 'users', userId);
  await setDoc(userDocRef, { preferences }, { merge: true });
}

// Track progress
export async function markNodeAsComplete(
  userId: string,
  roadmapId: string,
  nodeId: string
) {
  // Update userProgress collection
}

// Get user progress
export async function getUserProgress(userId: string) {
  // Fetch from Firestore
}
```

---

### Task 4: Add Resource Library
**Files to Create:**
- `src/app/resources/page.tsx` - Resource list page
- `src/components/ResourceCard.tsx` - Resource card component
- `src/components/ResourceFilter.tsx` - Search/filter component

**Features:**
- Display all resources
- Filter by category, difficulty, type
- Search by title
- Show ratings
- Link to resource URL

---

### Task 5: Implement Progress Tracking
**Files to Update:**
- `src/app/roadmap/[id]/page.tsx` - Add completion buttons
- `src/context/AuthContext.tsx` - Load progress data
- Update Dashboard to show real stats

---

## 🎯 Architecture Overview

```
User Journey:
1. Land on "/" → See hero/features
2. Click Sign Up → "/signup" 
3. Create account with email or Google
4. Redirected to "/onboarding"
5. Complete 5-question quiz
6. Preferences saved to Firestore
7. Redirected to "/dashboard"
8. View roadmaps and stats
9. Click roadmap → "/roadmap/[id]"
10. Explore nodes, mark complete
11. Progress updates in Firestore
```

## 📁 Important Files

### Authentication
- `src/context/AuthContext.tsx` - Auth state + user data
- `src/lib/firebase.ts` - Firebase init + helpers
- `src/app/signin/page.tsx` - Sign in UI
- `src/app/signup/page.tsx` - Sign up UI

### Pages
- `src/app/page.tsx` - Landing
- `src/app/dashboard/page.tsx` - Dashboard
- `src/app/onboarding/page.tsx` - Quiz

### Components
- `src/components/Navigation.tsx` - Nav bar
- `src/components/onboarding/OnboardingQuiz.tsx` - Quiz form
- `src/components/landing/Hero.tsx` - Landing sections

### Data
- `src/lib/roadmapData.ts` - Sample roadmap/resource data
- `src/types/index.ts` - All TypeScript interfaces

### Config
- `src/app/globals.css` - Global styles
- `next.config.ts` - Next.js config
- `tailwind.config.ts` - Tailwind config
- `.env.local.example` - Environment template

---

## 🔑 Key Concepts

### Context API (Auth State)
```tsx
// Use anywhere in app
const { user, loading, logout } = useAuth();

if (loading) return <Spinner />;
if (!user) return <Redirect to="/signin" />;

return <Dashboard />;
```

### TypeScript Types
```tsx
// All types defined in src/types/index.ts
import { UserProfile, Roadmap, UserProgress } from '@/types';

// Use them for type safety
const user: UserProfile = { ... };
const roadmap: Roadmap = { ... };
```

### Firestore Operations
```tsx
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { getFirestoreInstance } from '@/lib/firebase';

const db = getFirestoreInstance();
await setDoc(doc(db, 'users', userId), data);
```

---

## 🚀 Common Tasks

### Add a New Page
```tsx
// Create src/app/newpage/page.tsx
import { Navigation } from '@/components/Navigation';

export default function NewPage() {
  return (
    <div>
      <Navigation />
      {/* Page content */}
    </div>
  );
}
```

### Add a New Component
```tsx
// Create src/components/MyComponent.tsx
'use client'; // if using hooks

import { motion } from 'framer-motion';

export function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Component JSX */}
    </motion.div>
  );
}
```

### Use Auth in Component
```tsx
'use client';
import { useAuth } from '@/context/AuthContext';

export function MyComponent() {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return <div>Welcome, {user?.displayName}</div>;
}
```

### Fetch Data from Firestore
```tsx
import { collection, query, where, getDocs } from 'firebase/firestore';

const getUserData = async (userId: string) => {
  const db = getFirestoreInstance();
  const q = query(
    collection(db, 'users'),
    where('uid', '==', userId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs[0]?.data();
};
```

---

## 🐛 Debugging Tips

### Check Dev Console
- Press F12 in browser
- Check Console tab for errors
- Check Network tab for API calls

### Build Errors?
```bash
npm run build
# Shows all TypeScript and build errors
```

### Tailwind Not Working?
- Make sure class names are exact
- Check `tailwind.config.ts` for configured paths
- No dynamic class names (not detected by Tailwind)

### Firebase Not Working?
- Check `.env.local` has all variables
- Check Firebase Console for enabled auth methods
- Check Firestore security rules allow access
- Check browser console for error messages

---

## 📞 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Firebase not initialized" | Add credentials to .env.local |
| "Sign in not working" | Enable Email auth in Firebase Console |
| "Page blank" | Check browser console for errors |
| "Styles not applying" | Verify Tailwind class names |
| "Hot reload not working" | Save file again, check dev server logs |
| "Build failing" | Run `npm run build` to see errors |

---

## 🎓 Resources

- [Next.js App Router](https://nextjs.org/docs/app)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hooks](https://react.dev/reference/react/hooks)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Framer Motion](https://www.framer.com/motion/)

---

## ✨ Tips for Success

1. **Start with Firebase Setup** - Most critical blocker
2. **Test One Feature at a Time** - Avoid overwhelming changes
3. **Use Browser DevTools** - Essential for debugging
4. **Read Error Messages** - They tell you what's wrong
5. **Check Sample Data** - roadmapData.ts shows structure
6. **Keep Types Updated** - Add to src/types/index.ts
7. **Use Components Reusably** - Make them generic
8. **Test on Mobile** - Use DevTools device emulation
9. **Commit Frequently** - Git makes changes reversible
10. **Ask for Help** - Check error messages first

---

**Ready to Code?** 🚀
Start with Task 1 or Task 2 above!
