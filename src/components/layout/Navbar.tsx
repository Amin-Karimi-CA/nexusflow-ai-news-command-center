import React from 'react';
import { Button } from '@/components/ui/button';
import { Cpu } from 'lucide-react';
export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center">
              <Cpu className="text-slate-950 w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              NEXUS<span className="text-cyan-500">FLOW</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#" className="hover:text-cyan-400 transition-colors">Engine</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a>
          </div>
          <div>
            <Button className="bg-white text-slate-950 hover:bg-cyan-400 transition-colors font-bold">
              Request Demo
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}