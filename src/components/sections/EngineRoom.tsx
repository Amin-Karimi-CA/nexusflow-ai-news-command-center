import React from 'react';
import { motion } from 'framer-motion';
import { Database, Filter, Zap, Share2 } from 'lucide-react';
const steps = [
  {
    title: 'Aggregate',
    desc: 'Multi-source ingestion from RSS, APIs, and Web Scrapers.',
    icon: Database,
    color: 'border-blue-500',
    glow: 'bg-blue-500/20'
  },
  {
    title: 'Normalize',
    desc: 'Universal schema mapping and URL canonicalization.',
    icon: Filter,
    color: 'border-cyan-500',
    glow: 'bg-cyan-500/20'
  },
  {
    title: 'Enrich',
    desc: 'AI-driven sentiment analysis and entity extraction.',
    icon: Zap,
    color: 'border-purple-500',
    glow: 'bg-purple-500/20'
  },
  {
    title: 'Publish',
    desc: 'Clean, structured JSON/Protobuf delivery streams.',
    icon: Share2,
    color: 'border-green-500',
    glow: 'bg-green-500/20'
  }
];
export function EngineRoom() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Normalization Core</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our pipeline transforms chaotic raw feeds into structured intelligence within milliseconds.
          </p>
        </div>
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 hidden lg:block" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className={`w-16 h-16 rounded-2xl border ${step.color} ${step.glow} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}