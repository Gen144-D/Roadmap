import { Navigation } from '@/components/Navigation';

export default function RoadmapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navigation />
      {children}
    </div>
  );
}
