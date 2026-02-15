import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PRDOutput {
  executiveSummary: string;
  problemStatement: string;
  targetAudience: string;
  features: {
    must: string[];
    should: string[];
    could: string[];
  };
  architecture: string;
  techStack: {
    frontend: string[];
    backend: string[];
    database: string[];
    devops: string[];
  };
  databaseDesign: string;
  folderStructure: string;
  apiStructure: string;
  devopsRecommendation: string;
  milestoneTimeline: string;
  riskAnalysis: string;
  scalingStrategy: string;
}

export interface Version {
  id: string;
  productName: string;
  createdAt: Date;
  output: PRDOutput;
}

export interface ProductInput {
  productName: string;
  description: string;
  targetUsers: string;
  coreFeatures: string;
  timeline: string;
  budgetLevel: 'low' | 'medium' | 'enterprise';
}

interface AppState {
  // Navigation
  currentView: 'landing' | 'dashboard';
  setCurrentView: (view: 'landing' | 'dashboard') => void;
  
  // Form state
  input: ProductInput;
  setInput: (input: Partial<ProductInput>) => void;
  resetInput: () => void;
  
  // Generation state
  isGenerating: boolean;
  setIsGenerating: (generating: boolean) => void;
  generationTime: number;
  setGenerationTime: (time: number) => void;
  
  // Output state
  output: PRDOutput | null;
  setOutput: (output: PRDOutput | null) => void;
  typedOutput: PRDOutput | null;
  setTypedOutput: (output: PRDOutput | null) => void;
  
  // Version history
  versions: Version[];
  addVersion: (version: Version) => void;
  loadVersion: (versionId: string) => void;
  
  // Active section for typing animation
  activeSection: string | null;
  setActiveSection: (section: string | null) => void;
  
  // Share link
  shareLink: string | null;
  setShareLink: (link: string | null) => void;
}

const defaultInput: ProductInput = {
  productName: '',
  description: '',
  targetUsers: '',
  coreFeatures: '',
  timeline: '',
  budgetLevel: 'medium',
};

const defaultOutput: PRDOutput = {
  executiveSummary: '',
  problemStatement: '',
  targetAudience: '',
  features: { must: [], should: [], could: [] },
  architecture: '',
  techStack: { frontend: [], backend: [], database: [], devops: [] },
  databaseDesign: '',
  folderStructure: '',
  apiStructure: '',
  devopsRecommendation: '',
  milestoneTimeline: '',
  riskAnalysis: '',
  scalingStrategy: '',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Navigation
      currentView: 'landing',
      setCurrentView: (view) => set({ currentView: view }),
      
      // Form state
      input: defaultInput,
      setInput: (input) => set((state) => ({ input: { ...state.input, ...input } })),
      resetInput: () => set({ input: defaultInput }),
      
      // Generation state
      isGenerating: false,
      setIsGenerating: (generating) => set({ isGenerating: generating }),
      generationTime: 0,
      setGenerationTime: (time) => set({ generationTime: time }),
      
      // Output state
      output: null,
      setOutput: (output) => set({ output }),
      typedOutput: null,
      setTypedOutput: (output) => set({ typedOutput: output }),
      
      // Version history
      versions: [],
      addVersion: (version) => set((state) => ({ 
        versions: [version, ...state.versions].slice(0, 10) // Keep last 10 versions
      })),
      loadVersion: (versionId) => {
        const version = get().versions.find(v => v.id === versionId);
        if (version) {
          set({ 
            output: version.output,
            typedOutput: version.output,
            input: { ...defaultInput, productName: version.productName }
          });
        }
      },
      
      // Active section
      activeSection: null,
      setActiveSection: (section) => set({ activeSection: section }),
      
      // Share link
      shareLink: null,
      setShareLink: (link) => set({ shareLink: link }),
    }),
    {
      name: 'prodforge-storage',
      partialize: (state) => ({
        versions: state.versions,
        input: state.input,
      }),
    }
  )
);
