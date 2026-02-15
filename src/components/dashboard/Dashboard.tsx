'use client';

import { motion } from 'framer-motion';
import { DashboardSidebar } from './DashboardSidebar';
import { InputForm } from './InputForm';
import { OutputDisplay } from './OutputDisplay';
import { useAppStore, Version } from '@/lib/store';
import { v4 as uuidv4 } from 'uuid';
import { useSyncExternalStore, useEffect, useCallback } from 'react';

export function Dashboard() {
  const { 
    input, 
    isGenerating, 
    setIsGenerating, 
    output, 
    setOutput,
    setTypedOutput,
    generationTime, 
    setGenerationTime,
    addVersion,
  } = useAppStore();
  
  // Use useSyncExternalStore for hydration-safe rendering
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const generatePRD = useCallback(async () => {
    // Validate input before making API call
    if (!input.productName || !input.description || !input.targetUsers || !input.coreFeatures) {
      console.error('Missing required fields');
      return;
    }

    setIsGenerating(true);
    setOutput(null);
    setTypedOutput(null);
    const startTime = Date.now();

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Generation failed');
      }
      
      const data = await response.json();
      
      const endTime = Date.now();
      setGenerationTime((endTime - startTime) / 1000);
      
      setOutput(data);
      
      // Add to version history
      const version: Version = {
        id: uuidv4(),
        productName: input.productName,
        createdAt: new Date(),
        output: data,
      };
      addVersion(version);
      
    } catch (error) {
      console.error('Generation error:', error);
      setIsGenerating(false);
    } finally {
      setIsGenerating(false);
    }
  }, [input, setIsGenerating, setOutput, setTypedOutput, setGenerationTime, addVersion]);

  // Listen for generate event
  useEffect(() => {
    const handleGenerate = () => {
      generatePRD();
    };
    
    window.addEventListener('generatePRD', handleGenerate);
    
    return () => {
      window.removeEventListener('generatePRD', handleGenerate);
    };
  }, [generatePRD]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background noise-overlay flex">
      <DashboardSidebar />
      
      <main className="flex-1 ml-64 p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 h-[calc(100vh-48px)]">
          {/* Input Form - Left Column */}
          <motion.div 
            className="col-span-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="sticky top-6">
              <InputForm />
              
              {/* Architecture Diagram Mock */}
              {output && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 glass rounded-2xl p-5 border border-border"
                >
                  <h3 className="text-sm font-semibold mb-4 text-muted-foreground">
                    Architecture Overview
                  </h3>
                  <ArchitectureDiagram />
                </motion.div>
              )}
            </div>
          </motion.div>
          
          {/* Output Display - Right Column */}
          <motion.div 
            className="col-span-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <OutputDisplay />
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 400 250" className="w-full h-auto">
      {/* Background */}
      <rect width="400" height="250" fill="#0f0f13" rx="8" />
      
      {/* Client Layer */}
      <rect x="150" y="10" width="100" height="35" fill="#7c3aed" rx="6" opacity="0.3" />
      <rect x="150" y="10" width="100" height="35" fill="none" stroke="#7c3aed" strokeWidth="1" rx="6" />
      <text x="200" y="32" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="500">Client</text>
      
      {/* API Gateway */}
      <rect x="130" y="60" width="140" height="35" fill="#6366f1" rx="6" opacity="0.3" />
      <rect x="130" y="60" width="140" height="35" fill="none" stroke="#6366f1" strokeWidth="1" rx="6" />
      <text x="200" y="82" textAnchor="middle" fill="#818cf8" fontSize="12" fontWeight="500">API Gateway</text>
      
      {/* Service Boxes */}
      <rect x="30" y="115" width="80" height="40" fill="#10b981" rx="6" opacity="0.3" />
      <rect x="30" y="115" width="80" height="40" fill="none" stroke="#10b981" strokeWidth="1" rx="6" />
      <text x="70" y="140" textAnchor="middle" fill="#34d399" fontSize="10">Auth Service</text>
      
      <rect x="120" y="115" width="80" height="40" fill="#f59e0b" rx="6" opacity="0.3" />
      <rect x="120" y="115" width="80" height="40" fill="none" stroke="#f59e0b" strokeWidth="1" rx="6" />
      <text x="160" y="140" textAnchor="middle" fill="#fbbf24" fontSize="10">Core API</text>
      
      <rect x="210" y="115" width="80" height="40" fill="#ec4899" rx="6" opacity="0.3" />
      <rect x="210" y="115" width="80" height="40" fill="none" stroke="#ec4899" strokeWidth="1" rx="6" />
      <text x="250" y="140" textAnchor="middle" fill="#f472b6" fontSize="10">Workers</text>
      
      <rect x="300" y="115" width="80" height="40" fill="#06b6d4" rx="6" opacity="0.3" />
      <rect x="300" y="115" width="80" height="40" fill="none" stroke="#06b6d4" strokeWidth="1" rx="6" />
      <text x="340" y="140" textAnchor="middle" fill="#22d3ee" fontSize="10">Cache</text>
      
      {/* Database */}
      <rect x="130" y="180" width="140" height="35" fill="#8b5cf6" rx="6" opacity="0.3" />
      <rect x="130" y="180" width="140" height="35" fill="none" stroke="#8b5cf6" strokeWidth="1" rx="6" />
      <text x="200" y="202" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="500">Database</text>
      
      {/* External Services */}
      <rect x="300" y="180" width="80" height="35" fill="#ef4444" rx="6" opacity="0.3" />
      <rect x="300" y="180" width="80" height="35" fill="none" stroke="#ef4444" strokeWidth="1" rx="6" />
      <text x="340" y="202" textAnchor="middle" fill="#f87171" fontSize="10">External</text>
      
      {/* Connection Lines */}
      <line x1="200" y1="45" x2="200" y2="60" stroke="#7c3aed" strokeWidth="1" opacity="0.5" />
      <line x1="200" y1="95" x2="70" y2="115" stroke="#6366f1" strokeWidth="1" opacity="0.5" />
      <line x1="200" y1="95" x2="160" y2="115" stroke="#6366f1" strokeWidth="1" opacity="0.5" />
      <line x1="200" y1="95" x2="250" y2="115" stroke="#6366f1" strokeWidth="1" opacity="0.5" />
      <line x1="200" y1="95" x2="340" y2="115" stroke="#6366f1" strokeWidth="1" opacity="0.5" />
      <line x1="160" y1="155" x2="180" y2="180" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
      <line x1="250" y1="155" x2="220" y2="180" stroke="#ec4899" strokeWidth="1" opacity="0.5" />
      <line x1="340" y1="155" x2="340" y2="180" stroke="#06b6d4" strokeWidth="1" opacity="0.5" />
      
      {/* Decorative dots */}
      <circle cx="200" cy="230" r="2" fill="#7c3aed" opacity="0.5" />
      <circle cx="190" cy="235" r="1.5" fill="#6366f1" opacity="0.5" />
      <circle cx="210" cy="235" r="1.5" fill="#6366f1" opacity="0.5" />
    </svg>
  );
}
