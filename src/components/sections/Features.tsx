import React from 'react';
import { TechCard } from '@/components/ui/tech-card';
import { ShieldAlert, Globe, Layers, BarChart3, Database, Key } from 'lucide-react';
const featureList = [
  {
    title: 'URL Normalization',
    desc: 'Strip tracking params and resolve redirects for canonical linking.',
    icon: Globe
  },
  {
    title: 'Zero Duplicates',
    desc: 'Advanced fuzzy hashing detects rewritten stories across platforms.',
    icon: ShieldAlert
  },
  {
    title: 'Entity Enrichment',
    desc: 'Automatically tag companies, people, and locations with high precision.',
    icon: Layers
  },
  {
    title: 'Global Analytics',
    desc: 'Track trend velocity across geographic regions in real-time.',
    icon: BarChart3
  },
  {
    title: 'Flexible Storage',
    desc: 'Export to PostgreSQL, ElasticSearch, or S3 via simple webhooks.',
    icon: Database
  },
  {
    title: 'API First',
    desc: 'Comprehensive documentation for seamless enterprise integration.',
    icon: Key
  }
];
export function Features() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 italic">Enterprise Capabilities</h2>
          <div className="h-1 w-20 bg-cyan-500 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((f, i) => (
            <TechCard key={i} delay={i * 0.05}>
              <f.icon className="w-10 h-10 text-cyan-500 mb-4" />
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </TechCard>
          ))}
        </div>
      </div>
    </section>
  );
}