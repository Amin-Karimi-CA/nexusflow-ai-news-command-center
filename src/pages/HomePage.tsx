import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { StatsBar } from '@/components/sections/StatsBar';
import { EngineRoom } from '@/components/sections/EngineRoom';
import { Features } from '@/components/sections/Features';
import { LiveFeed } from '@/components/sections/LiveFeed';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/sonner';
export function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <EngineRoom />
        <LiveFeed />
        <Features />
      </main>
      <Footer />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}