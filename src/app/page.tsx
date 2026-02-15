'use client';

import { useAppStore } from '@/lib/store';
import { LandingPage } from '@/components/landing/LandingPage';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { useSyncExternalStore, useEffect } from 'react';

export default function Home() {
  const { currentView, setCurrentView } = useAppStore();
  
  // Use useSyncExternalStore for hydration-safe rendering
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Handle URL hash navigation - only run once on mount
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#dashboard') {
        setCurrentView('dashboard');
      }
    };
    
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setCurrentView]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      {currentView === 'landing' ? <LandingPage /> : <Dashboard />}
    </main>
  );
}
