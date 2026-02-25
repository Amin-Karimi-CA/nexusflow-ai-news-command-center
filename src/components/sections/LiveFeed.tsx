import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateNewsItem, NewsItem } from '@/lib/data-simulation';
import { Terminal, ShieldCheck, Activity } from 'lucide-react';
export function LiveFeed() {
  const [items, setItems] = useState<NewsItem[]>([]);
  useEffect(() => {
    // Initial feed
    setItems(Array.from({ length: 5 }, generateNewsItem));
    const interval = setInterval(() => {
      setItems(prev => [generateNewsItem(), ...prev.slice(0, 7)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="py-24 bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Live Processing</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">Observe the Flow in Real-Time</h2>
            <p className="text-lg text-muted-foreground mb-8">
              NexusFlow handles the heavy lifting of de-duplication and enrichment so your engineers don't have to. Every entry you see is normalized across multiple sources.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
                <ShieldCheck className="w-6 h-6 text-green-400 shrink-0" />
                <div>
                  <p className="font-bold">Deduplication Engine</p>
                  <p className="text-sm text-muted-foreground">Collision detection ensures 100% unique item IDs across global sources.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/5 blur-3xl rounded-full" />
            <div className="relative rounded-xl border border-white/10 bg-slate-900 overflow-hidden shadow-2xl">
              <div className="bg-slate-800/50 px-4 py-2 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-mono text-muted-foreground">nexus_engine_v4_output.stream</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
              </div>
              <div className="p-4 h-[400px] overflow-hidden font-mono text-xs">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20, height: 0 }}
                      animate={{ opacity: 1, x: 0, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-3 pb-3 border-b border-white/5 last:border-0"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-cyan-400">[{item.timestamp}]</span>
                        <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-white/70 uppercase">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-white/90 line-clamp-1">{item.title}</p>
                      <div className="flex justify-between mt-1 text-white/40">
                        <span>SRC: {item.source}</span>
                        <span>CONF: {item.confidence}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}