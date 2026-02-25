import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
export function StatsBar() {
  const [counts, setCounts] = useState({ processed: 0, duplicates: 0, time: 0 });
  useEffect(() => {
    const targets = { processed: 1245890, duplicates: 45210, time: 8420 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounts({
        processed: Math.floor(targets.processed * progress),
        duplicates: Math.floor(targets.duplicates * progress),
        time: Math.floor(targets.time * progress),
      });
      if (currentStep >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);
  const stats = [
    { label: 'DATA POINTS PROCESSED', value: counts.processed.toLocaleString(), color: 'text-cyan-400' },
    { label: 'DUPLICATES ELIMINATED', value: counts.duplicates.toLocaleString(), color: 'text-purple-400' },
    { label: 'ENGINEER HOURS SAVED', value: counts.time.toLocaleString(), color: 'text-green-400' },
  ];
  return (
    <div className="border-y border-white/5 bg-slate-950/80 backdrop-blur-md sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground mb-1">
                {stat.label}
              </span>
              <span className={`text-3xl font-mono font-bold ${stat.color}`}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}