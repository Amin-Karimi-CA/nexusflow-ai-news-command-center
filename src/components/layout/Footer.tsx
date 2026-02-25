import React from 'react';
import { Cpu, Github, Twitter, Linkedin } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center">
                <Cpu className="text-slate-950 w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                NEXUS<span className="text-cyan-500">FLOW</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              The next-generation intelligence layer for news aggregators and financial institutions.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 text-muted-foreground hover:text-white cursor-pointer" />
              <Github className="w-5 h-5 text-muted-foreground hover:text-white cursor-pointer" />
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-white cursor-pointer" />
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-white cursor-pointer transition-colors">API</li>
              <li className="hover:text-white cursor-pointer transition-colors">Live Feed</li>
              <li className="hover:text-white cursor-pointer transition-colors">SDKs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-white cursor-pointer transition-colors">About</li>
              <li className="hover:text-white cursor-pointer transition-colors">Security</li>
              <li className="hover:text-white cursor-pointer transition-colors">Status</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
              <li className="hover:text-white cursor-pointer transition-colors">Compliance</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NexusFlow Engine. All rights reserved. Built for high-throughput environments.
        </div>
      </div>
    </footer>
  );
}