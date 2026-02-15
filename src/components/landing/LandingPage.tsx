'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Zap, 
  FileText, 
  GitBranch, 
  Calendar,
  Shield,
  Rocket,
  ArrowRight,
  Play,
  Star,
  CheckCircle,
  Layers,
  Code2,
  Database,
  Menu,
  X,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/lib/store';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Planning',
    description: 'Transform simple ideas into comprehensive product requirements using advanced AI analysis.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Layers,
    title: 'Architecture Design',
    description: 'Get detailed technical architecture recommendations tailored to your product needs.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Calendar,
    title: 'Roadmap Generation',
    description: 'Auto-generate milestone timelines and development roadmaps with realistic estimates.',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    icon: FileText,
    title: 'Export Tools',
    description: 'Export your PRD as PDF, Markdown, or share via link with your team instantly.',
    gradient: 'from-green-500 to-emerald-500',
  },
];

const stats = [
  { value: '10,000+', label: 'PRDs Generated' },
  { value: '500+', label: 'Teams Using' },
  { value: '95%', label: 'Time Saved' },
  { value: '4.9/5', label: 'User Rating' },
];

const testimonials = [
  {
    quote: "ProdForge AI cut our planning phase from weeks to hours. It's like having a senior PM on demand.",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    avatar: "SC"
  },
  {
    quote: "The architecture recommendations were spot-on. It understood our needs better than we did.",
    author: "Marcus Johnson",
    role: "Founder at DevScale",
    avatar: "MJ"
  },
  {
    quote: "Finally, a tool that makes documentation exciting. Our team loves it.",
    author: "Emily Rodriguez",
    role: "Product Lead at Innovate",
    avatar: "ER"
  },
];

export function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background noise-overlay">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">ProdForge AI</span>
            </motion.div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-white transition-colors">How it Works</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-white transition-colors">Testimonials</a>
              <Button 
                onClick={() => setCurrentView('dashboard')}
                className="btn-gradient text-white font-semibold"
              >
                Launch App
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-strong border-t border-border"
            >
              <div className="px-4 py-4 space-y-4">
                <a href="#features" className="block text-muted-foreground hover:text-white">Features</a>
                <a href="#how-it-works" className="block text-muted-foreground hover:text-white">How it Works</a>
                <a href="#testimonials" className="block text-muted-foreground hover:text-white">Testimonials</a>
                <Button 
                  onClick={() => {
                    setCurrentView('dashboard');
                    setIsMenuOpen(false);
                  }}
                  className="w-full btn-gradient text-white"
                >
                  Launch App
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-6 px-4 py-2 border-purple-500/30 bg-purple-500/10">
              <Sparkles className="w-4 h-4 mr-2 text-purple-400" />
              <span className="text-purple-300">AI-Powered Product Planning</span>
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            From Idea to Architecture
            <br />
            <span className="gradient-text">in Seconds.</span>
          </motion.h1>

          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Transform your product ideas into comprehensive PRDs, technical architecture, 
            and engineering plans with the power of AI. Save weeks of planning in minutes.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button 
              size="lg"
              onClick={() => setCurrentView('dashboard')}
              className="btn-gradient text-white font-semibold px-8 py-6 text-lg glow-purple"
            >
              Start Building Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-border hover:bg-white/5"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Hero Image/Mockup */}
        <motion.div
          className="mt-20 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="glass rounded-2xl p-2 glow-border">
              <div className="bg-[#0d0d11] rounded-xl overflow-hidden">
                {/* Mockup header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 text-center text-sm text-muted-foreground">
                    ProdForge AI - Dashboard
                  </div>
                </div>
                {/* Mockup content */}
                <div className="p-6 space-y-4">
                  <div className="flex gap-4">
                    <div className="w-64 h-8 rounded-lg bg-white/5 shimmer" />
                    <div className="w-32 h-8 rounded-lg bg-purple-500/20" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 h-32 rounded-lg bg-white/5 shimmer" />
                    <div className="h-32 rounded-lg bg-white/5 shimmer" />
                  </div>
                  <div className="h-64 rounded-lg bg-white/5 shimmer" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4 px-4 py-2 border-purple-500/30">
              <Star className="w-4 h-4 mr-2 text-purple-400" />
              <span className="text-purple-300">Core Features</span>
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to
              <span className="gradient-text"> Plan & Build</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From initial concept to detailed architecture, ProdForge AI handles every aspect of product planning.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card glass rounded-2xl p-6 cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4 px-4 py-2 border-blue-500/30">
              <GitBranch className="w-4 h-4 mr-2 text-blue-400" />
              <span className="text-blue-300">How It Works</span>
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Three Steps to
              <span className="gradient-text"> Production-Ready Docs</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Describe Your Idea', description: 'Enter your product name, target users, and core features. Add timeline and budget constraints.', icon: FileText },
              { step: '02', title: 'AI Analysis', description: 'Our AI analyzes your input and generates comprehensive requirements, architecture, and roadmap.', icon: Sparkles },
              { step: '03', title: 'Export & Share', description: 'Review, refine, and export your PRD as PDF or Markdown. Share with your team instantly.', icon: Rocket },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-px bg-gradient-to-r from-purple-500/50 to-transparent transform translate-x-1/2" />
                )}
                <div className="glass rounded-2xl p-8 text-center relative z-10">
                  <div className="text-6xl font-bold gradient-text opacity-20 absolute top-4 left-4">{item.step}</div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/20 flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Output Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4 px-4 py-2 border-green-500/30">
              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
              <span className="text-green-300">What You Get</span>
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Comprehensive Output,
              <span className="gradient-text"> Every Time</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: 'Executive Summary', description: 'High-level overview of your product vision and goals' },
              { icon: Layers, title: 'Technical Architecture', description: 'Detailed system design and component breakdown' },
              { icon: Code2, title: 'Tech Stack Recommendation', description: 'Curated technology choices based on your needs' },
              { icon: Database, title: 'Database Design', description: 'Schema overview and data model suggestions' },
              { icon: Calendar, title: 'Milestone Timeline', description: 'Realistic development roadmap with phases' },
              { icon: Shield, title: 'Risk Analysis', description: 'Potential risks and mitigation strategies' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="glass rounded-xl p-5 flex items-start gap-4 hover:border-purple-500/30 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4 px-4 py-2 border-amber-500/30">
              <Star className="w-4 h-4 mr-2 text-amber-400" />
              <span className="text-amber-300">What Teams Say</span>
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Trusted by
              <span className="gradient-text"> Innovation Teams</span>
            </h2>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="glass rounded-2xl p-8 md:p-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {testimonials[activeTestimonial].avatar}
                </div>
                <p className="text-xl md:text-2xl mb-6 text-foreground/90">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold">{testimonials[activeTestimonial].author}</div>
                  <div className="text-sm text-muted-foreground">{testimonials[activeTestimonial].role}</div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeTestimonial ? 'w-8 bg-purple-500' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center glass rounded-3xl p-12 md:p-16 glow-border"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Build
            <span className="gradient-text"> Something Great?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands of teams who have transformed their product planning with ProdForge AI.
          </p>
          <Button 
            size="lg"
            onClick={() => setCurrentView('dashboard')}
            className="btn-gradient text-white font-semibold px-10 py-7 text-lg glow-purple"
          >
            Get Started Free
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-sm text-muted-foreground mt-4">No credit card required</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">ProdForge AI</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <span>© 2025 ProdForge AI. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
