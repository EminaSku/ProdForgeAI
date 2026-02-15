'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  ArrowLeft, 
  History,
  Settings,
  HelpCircle,
  Sparkles,
  FileText,
  Layers,
  Code2,
  Database,
  Calendar,
  Shield,
  Cloud,
  GitBranch,
  Rocket,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useAppStore, Version } from '@/lib/store';
import { useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navItems = [
  { icon: Sparkles, label: 'Generate', active: true },
  { icon: History, label: 'History' },
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' },
];

export function DashboardSidebar() {
  const { versions, loadVersion, currentView, setCurrentView } = useAppStore();
  const [showHistory, setShowHistory] = useState(false);

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 h-screen glass-strong border-r border-border flex flex-col fixed left-0 top-0 z-40"
    >
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <button 
          onClick={() => setCurrentView('landing')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">ProdForge AI</span>
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1">
        <TooltipProvider>
          {navItems.map((item, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => {
                    if (item.label === 'History') {
                      setShowHistory(!showHistory);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    item.active && !showHistory
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                      : 'text-muted-foreground hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                {item.label}
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>

      <Separator className="mx-4" />

      {/* Version History */}
      <div className="flex-1 overflow-hidden">
        <div className="p-3">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors"
          >
            <span>Version History</span>
            <Badge variant="outline" className="text-xs">
              {versions.length}
            </Badge>
          </button>
        </div>

        <ScrollArea className="h-[calc(100%-60px)]">
          <AnimatePresence>
            {showHistory && versions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="px-3 space-y-2"
              >
                {versions.map((version: Version) => (
                  <button
                    key={version.id}
                    onClick={() => loadVersion(version.id)}
                    className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-purple-500/30"
                  >
                    <div className="font-medium text-sm truncate">{version.productName}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(version.createdAt).toLocaleDateString()}
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </ScrollArea>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="glass rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Rocket className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium">Pro Tip</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Add detailed core features for more accurate architecture recommendations.
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
