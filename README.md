# TradeMap - AI-Powered Trading Education Platform

A comprehensive web application that provides visual learning roadmaps for aspiring traders in the Philippines. Master stocks (PSE), forex, and crypto trading through structured, AI-powered learning paths.

## 🚀 Features

### Core Features (MVP)
- **Interactive Roadmap Viewer**: Visual node-based roadmaps for PSE, Forex, and Crypto trading
- **User Authentication**: Google Sign-in and Email/Password authentication via Firebase
- **AI-Powered Recommendations**: Personalized learning paths based on onboarding quiz
- **Progress Tracking**: Track completed modules and maintain learning streaks
- **Resource Library**: Curated learning resources (videos, articles, courses, tools)
- **User Dashboard**: View progress, stats, and AI-recommended next steps
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Roadmap Visualization**: ReactFlow
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend & Database
- **Authentication**: Firebase Auth (Google, Email/Password)
- **Database**: Firestore
- **Storage**: Firebase Storage
- **Hosting**: Firebase Hosting

## 📋 Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/       # React components
├── context/         # Auth context
├── lib/             # Utilities (Firebase, roadmap data)
└── types/           # TypeScript types
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Firebase account

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Firebase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📚 Current Implementation

✅ **Phase 1 Complete:**
- Landing page with hero, features, roadmaps preview
- Navigation component with auth state
- Authentication context setup
- TypeScript types and interfaces
- Firebase configuration (client-side)
- Onboarding quiz component (multi-step form)
- Sample roadmap and resource data structure

🔄 **Phase 2 In Progress:**
- Build interactive roadmap viewer with ReactFlow
- Implement progress tracking system
- Create resource library

📋 **Planned:**
- User dashboard
- AI recommendation engine
- Auth pages (Sign in/Sign up)
- Admin panel for content management
- Flutter mobile app

## 🎯 Development Priority

Follow the numbered tasks in Phase 2-4 to continue building:

1. Create authentication pages (signin, signup)
2. Build roadmap viewer component with ReactFlow
3. Implement progress tracking in Firestore
4. Create user dashboard
5. Add resource library with search/filter
6. Implement AI recommendations
7. Add remaining roadmaps (Forex, Crypto)
8. Polish UI/UX and mobile responsiveness

## 🌐 Deployment

```bash
# Build for production
npm run build

# Deploy to Firebase Hosting
npm install -g firebase-tools
firebase init
firebase deploy
```

---

**Next Steps:** Continue with Phase 2 implementation. See TODO list for detailed tasks.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
