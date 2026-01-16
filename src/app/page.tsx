import { Navigation } from '@/components/Navigation';
import { Hero, Features, Roadmaps, CTA } from '@/components/landing/Hero';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navigation />
      <Hero />
      <Features />
      <Roadmaps />
      <CTA />
    </div>
  );
}
