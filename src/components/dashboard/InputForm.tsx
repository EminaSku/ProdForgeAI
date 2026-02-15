'use client';

import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Loader2,
  Zap,
  Target,
  Users,
  Clock,
  DollarSign,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppStore } from '@/lib/store';
import { useState } from 'react';

export function InputForm() {
  const { input, setInput, isGenerating } = useAppStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!input.productName.trim()) {
      newErrors.productName = 'Product name is required';
    }
    if (!input.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!input.targetUsers.trim()) {
      newErrors.targetUsers = 'Target users is required';
    }
    if (!input.coreFeatures.trim()) {
      newErrors.coreFeatures = 'Core features is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    // This will be connected to the API
    const event = new CustomEvent('generatePRD');
    window.dispatchEvent(event);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 border border-border"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Product Details</h2>
          <p className="text-sm text-muted-foreground">Tell us about your product idea</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Product Name */}
        <div className="space-y-2">
          <Label htmlFor="productName" className="flex items-center gap-2">
            <Target className="w-4 h-4 text-purple-400" />
            Product Name
          </Label>
          <Input
            id="productName"
            placeholder="e.g., TaskMaster Pro"
            value={input.productName}
            onChange={(e) => setInput({ productName: e.target.value })}
            className={`bg-white/5 border-border focus:border-purple-500 ${errors.productName ? 'border-red-500' : ''}`}
          />
          {errors.productName && (
            <p className="text-xs text-red-400">{errors.productName}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Short Description
          </Label>
          <Textarea
            id="description"
            placeholder="Describe your product in a few sentences..."
            value={input.description}
            onChange={(e) => setInput({ description: e.target.value })}
            rows={3}
            className={`bg-white/5 border-border focus:border-purple-500 resize-none ${errors.description ? 'border-red-500' : ''}`}
          />
          {errors.description && (
            <p className="text-xs text-red-400">{errors.description}</p>
          )}
        </div>

        {/* Target Users */}
        <div className="space-y-2">
          <Label htmlFor="targetUsers" className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            Target Users
          </Label>
          <Textarea
            id="targetUsers"
            placeholder="Who will use this product? (e.g., Small business owners, developers, students)"
            value={input.targetUsers}
            onChange={(e) => setInput({ targetUsers: e.target.value })}
            rows={2}
            className={`bg-white/5 border-border focus:border-purple-500 resize-none ${errors.targetUsers ? 'border-red-500' : ''}`}
          />
          {errors.targetUsers && (
            <p className="text-xs text-red-400">{errors.targetUsers}</p>
          )}
        </div>

        {/* Core Features */}
        <div className="space-y-2">
          <Label htmlFor="coreFeatures" className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Core Features
          </Label>
          <Textarea
            id="coreFeatures"
            placeholder="List the main features (one per line or comma-separated)"
            value={input.coreFeatures}
            onChange={(e) => setInput({ coreFeatures: e.target.value })}
            rows={3}
            className={`bg-white/5 border-border focus:border-purple-500 resize-none ${errors.coreFeatures ? 'border-red-500' : ''}`}
          />
          {errors.coreFeatures && (
            <p className="text-xs text-red-400">{errors.coreFeatures}</p>
          )}
        </div>

        {/* Timeline and Budget Row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Timeline */}
          <div className="space-y-2">
            <Label htmlFor="timeline" className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              Timeline (Optional)
            </Label>
            <Input
              id="timeline"
              placeholder="e.g., 3 months"
              value={input.timeline}
              onChange={(e) => setInput({ timeline: e.target.value })}
              className="bg-white/5 border-border focus:border-purple-500"
            />
          </div>

          {/* Budget Level */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-purple-400" />
              Budget Level
            </Label>
            <Select
              value={input.budgetLevel}
              onValueChange={(value: 'low' | 'medium' | 'enterprise') => 
                setInput({ budgetLevel: value })
              }
            >
              <SelectTrigger className="bg-white/5 border-border focus:border-purple-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#16161d] border-border">
                <SelectItem value="low">Low Budget</SelectItem>
                <SelectItem value="medium">Medium Budget</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={isGenerating}
          className="w-full btn-gradient text-white font-semibold py-6 text-lg glow-purple mt-4"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating PRD...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate PRD
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
