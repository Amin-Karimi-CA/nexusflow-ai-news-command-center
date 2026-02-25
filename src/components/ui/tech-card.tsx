import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
interface TechCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}
export function TechCard({ children, className, delay = 0 }: TechCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "relative group overflow-hidden rounded-xl border border-white/10 bg-slate-900/50 backdrop-blur-xl transition-all hover:border-cyan-500/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative p-6 z-10">
        {children}
      </div>
    </motion.div>
  );
}