import { NextRequest, NextResponse } from 'next/server';

interface ProductInput {
  productName: string;
  description: string;
  targetUsers: string;
  coreFeatures: string;
  timeline: string;
  budgetLevel: 'low' | 'medium' | 'enterprise';
}

// Generate PRD using LLM
async function generateWithLLM(input: ProductInput) {
  try {
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();

    const systemPrompt = `You are an expert product manager and software architect with 15+ years of experience in building scalable software products. Your task is to generate comprehensive Product Requirements Documents (PRDs) and technical architecture recommendations.

You must respond in a specific JSON format with the following structure:
{
  "executiveSummary": "A 2-3 paragraph high-level overview",
  "problemStatement": "Clear description of the problem being solved",
  "targetAudience": "Detailed description of target users with personas",
  "features": {
    "must": ["feature1", "feature2", ...],
    "should": ["feature1", "feature2", ...],
    "could": ["feature1", "feature2", ...]
  },
  "architecture": "Detailed technical architecture description",
  "techStack": {
    "frontend": ["React", "TypeScript", ...],
    "backend": ["Node.js", "Express", ...],
    "database": ["PostgreSQL", "Redis", ...],
    "devops": ["Docker", "AWS", ...]
  },
  "databaseDesign": "Database schema overview and data model",
  "folderStructure": "Suggested project folder structure",
  "apiStructure": "REST API endpoints overview",
  "devopsRecommendation": "DevOps and cloud infrastructure recommendations",
  "milestoneTimeline": "Development phases and timeline",
  "riskAnalysis": "Potential risks and mitigation strategies",
  "scalingStrategy": "How to scale the product"
}

Be specific, practical, and professional. Consider the budget level in your recommendations.`;

    const userPrompt = `Generate a comprehensive PRD and technical architecture for the following product:

**Product Name:** ${input.productName}

**Description:** ${input.description}

**Target Users:** ${input.targetUsers}

**Core Features:** ${input.coreFeatures}

**Timeline:** ${input.timeline || 'Not specified'}

**Budget Level:** ${input.budgetLevel}

Please generate a complete, production-ready PRD following the JSON format specified. Be detailed and practical.`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'assistant', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      thinking: { type: 'disabled' }
    });

    const responseText = completion.choices[0]?.message?.content;

    if (!responseText) {
      throw new Error('Empty response from AI');
    }

    // Try to extract JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('No JSON found in response');
  } catch {
    console.log('LLM generation failed, using intelligent fallback');
    return null;
  }
}

// Intelligent PRD generator (fallback when LLM is unavailable)
function generateIntelligentPRD(input: ProductInput) {
  const features = input.coreFeatures
    .split(/[,\n]/)
    .map(f => f.trim())
    .filter(Boolean);

  const budgetMultipliers = {
    low: { team: 'small', timeline: 'extended', infrastructure: 'cost-effective' },
    medium: { team: 'balanced', timeline: 'standard', infrastructure: 'scalable' },
    enterprise: { team: 'large', timeline: 'accelerated', infrastructure: 'enterprise-grade' }
  };

  const budget = budgetMultipliers[input.budgetLevel];

  return {
    executiveSummary: `${input.productName} is a ${input.description.toLowerCase()}. This document outlines the comprehensive product requirements, technical architecture, and development roadmap for delivering a production-ready solution.

The product addresses the needs of ${input.targetUsers.toLowerCase()}, providing them with a modern, scalable, and user-friendly platform. With a ${budget.team} team approach and ${budget.timeline} timeline, we aim to deliver exceptional value while maintaining high quality standards.

This PRD covers all aspects of the product development lifecycle, from core features to risk mitigation strategies, ensuring a clear path from concept to deployment.`,
    
    problemStatement: `The target users (${input.targetUsers}) currently face challenges in achieving their goals efficiently. Existing solutions often lack the specific features and workflows needed, leading to reduced productivity and user satisfaction.

${input.productName} addresses these pain points by providing ${input.description.toLowerCase()}, with a focus on ${features.slice(0, 3).join(', ')}. The solution is designed to be intuitive, performant, and scalable to meet growing user demands.`,
    
    targetAudience: `Primary Users: ${input.targetUsers}

User Personas:
1. Power Users - Highly engaged users who utilize all advanced features and require maximum customization options.
2. Casual Users - Users who need core functionality with minimal complexity and prefer guided experiences.
3. Administrative Users - Users responsible for managing settings, monitoring usage, and configuring system behavior.

Demographics: Professionals seeking efficient solutions for their daily workflows, typically aged 25-55, comfortable with modern web applications.

Technical Proficiency: Ranges from basic to advanced, requiring the interface to be intuitive for beginners while offering depth for experienced users.`,
    
    features: {
      must: features.slice(0, Math.ceil(features.length * 0.6)),
      should: features.slice(Math.ceil(features.length * 0.6), Math.ceil(features.length * 0.85)),
      could: features.slice(Math.ceil(features.length * 0.85))
    },
    
    architecture: `${input.productName} will be built using a modern, cloud-native architecture optimized for ${budget.infrastructure} deployment.

**Frontend Layer:**
- Single Page Application (SPA) with responsive design
- Progressive Web App (PWA) capabilities for offline support
- Component-based architecture for maintainability

**Backend Layer:**
- RESTful API with GraphQL support for complex queries
- Microservices architecture for scalability
- Event-driven communication for real-time features

**Data Layer:**
- Primary database for transactional data
- Cache layer for frequently accessed data
- File storage for user uploads and assets

**Infrastructure:**
- Containerized deployment with auto-scaling
- CDN for static assets
- Monitoring and logging for observability`,
    
    techStack: {
      frontend: [
        'React 18',
        'TypeScript',
        'Tailwind CSS',
        'React Query',
        'Zustand'
      ],
      backend: [
        'Node.js',
        'Express/Fastify',
        'GraphQL',
        'JWT Authentication',
        'Zod Validation'
      ],
      database: [
        input.budgetLevel === 'enterprise' ? 'PostgreSQL' : 'PostgreSQL/SQLite',
        'Redis Cache',
        'Prisma ORM'
      ],
      devops: [
        'Docker',
        input.budgetLevel === 'enterprise' ? 'Kubernetes' : 'Docker Compose',
        input.budgetLevel === 'enterprise' ? 'AWS/GCP' : 'Vercel/Railway',
        'GitHub Actions'
      ]
    },
    
    databaseDesign: `**Core Entities:**

1. Users
   - id, email, password_hash, name, role, created_at, updated_at

2. Projects/Resources (based on product type)
   - id, user_id, name, description, status, metadata, timestamps

3. Settings/Configuration
   - id, user_id, key, value, timestamps

**Relationships:**
- Users have many Projects/Resources (1:N)
- Projects can have many Settings (1:N)
- Users can have roles and permissions (M:N)

**Indexes:**
- Primary keys on all id fields
- Indexes on user_id for quick lookups
- Full-text search indexes on name and description fields`,
    
    folderStructure: `${input.productName.toLowerCase().replace(/\s+/g, '-')}/
├── src/
│   ├── app/                 # Next.js app router pages
│   │   ├── (auth)/          # Auth-related pages
│   │   ├── (dashboard)/     # Main application pages
│   │   └── api/             # API routes
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── features/        # Feature-specific components
│   │   └── layouts/         # Layout components
│   ├── lib/
│   │   ├── db.ts            # Database client
│   │   ├── auth.ts          # Authentication utilities
│   │   └── utils.ts         # Helper functions
│   ├── hooks/               # Custom React hooks
│   ├── stores/              # State management
│   └── types/               # TypeScript definitions
├── prisma/
│   └── schema.prisma        # Database schema
├── public/                  # Static assets
└── tests/                   # Test files`,
    
    apiStructure: `**Authentication Endpoints:**
- POST /api/auth/register - Create new user account
- POST /api/auth/login - Authenticate user
- POST /api/auth/logout - End user session
- GET /api/auth/me - Get current user

**Resource Endpoints:**
- GET /api/resources - List all resources (paginated)
- POST /api/resources - Create new resource
- GET /api/resources/:id - Get single resource
- PUT /api/resources/:id - Update resource
- DELETE /api/resources/:id - Delete resource

**User Endpoints:**
- GET /api/users/profile - Get user profile
- PUT /api/users/profile - Update profile
- GET /api/users/settings - Get user settings
- PUT /api/users/settings - Update settings

**Query Parameters:**
- ?page=1&limit=20 - Pagination
- ?sort=created_at&order=desc - Sorting
- ?filter[status]=active - Filtering`,
    
    devopsRecommendation: `**Deployment Strategy:**
${input.budgetLevel === 'enterprise' ? 
`- Multi-region deployment for high availability
- Blue-green deployments for zero-downtime updates
- Auto-scaling based on CPU/memory metrics
- Dedicated database instances with read replicas` :
`- Single-region deployment with CDN
- Rolling deployments with health checks
- Basic auto-scaling for traffic spikes
- Managed database services`}

**CI/CD Pipeline:**
1. Code push to main branch triggers build
2. Run linting and type checking
3. Execute test suite
4. Build Docker image
5. Deploy to staging environment
6. Run integration tests
7. Deploy to production (manual approval for enterprise)

**Monitoring:**
- Application performance monitoring (APM)
- Error tracking and alerting
- Log aggregation and analysis
- Uptime monitoring with status page

**Security:**
- HTTPS everywhere with SSL certificates
- Rate limiting on API endpoints
- Input validation and sanitization
- Regular security audits`,
    
    milestoneTimeline: input.timeline ? `**Phase 1: Foundation (${input.timeline})**
- Week 1-2: Project setup, architecture design
- Week 3-4: Core infrastructure, database design
- Week 5-6: Authentication, user management
- Week 7-8: Basic UI components, layouts

**Phase 2: Core Features**
- Week 9-12: Primary feature implementation
- Week 13-14: Integration testing, bug fixes
- Week 15-16: Performance optimization

**Phase 3: Polish & Launch**
- Week 17-18: UI/UX refinement
- Week 19-20: Beta testing, feedback collection
- Week 21-22: Final adjustments, documentation
- Week 23-24: Production deployment, monitoring` :
`**Phase 1: Foundation (4 weeks)**
- Project setup, architecture design
- Core infrastructure, database design
- Authentication, user management
- Basic UI components, layouts

**Phase 2: Core Features (6 weeks)**
- Primary feature implementation
- Integration testing, bug fixes
- Performance optimization

**Phase 3: Polish & Launch (4 weeks)**
- UI/UX refinement
- Beta testing, feedback collection
- Final adjustments, documentation
- Production deployment, monitoring`,
    
    riskAnalysis: `**Technical Risks:**
1. Scalability bottlenecks under high load
   - Mitigation: Implement caching, optimize queries, load testing

2. Third-party service dependencies
   - Mitigation: Use fallback providers, implement circuit breakers

3. Data security vulnerabilities
   - Mitigation: Regular audits, encryption, access controls

**Business Risks:**
1. Scope creep during development
   - Mitigation: Clear requirements, change management process

2. User adoption challenges
   - Mitigation: User research, iterative feedback, onboarding flow

3. Timeline delays
   - Mitigation: Buffer time, prioritization, agile methodology

**Operational Risks:**
1. Service downtime
   - Mitigation: Monitoring, alerts, incident response plan

2. Data loss
   - Mitigation: Regular backups, disaster recovery plan`,
    
    scalingStrategy: `**Horizontal Scaling:**
- Add more server instances behind load balancer
- Distribute read traffic across database replicas
- Implement microservices for independent scaling

**Vertical Scaling:**
- Upgrade server resources (CPU, RAM)
- Optimize database performance
- Increase cache size

**Performance Optimization:**
- Implement CDN for static assets
- Use edge functions for global performance
- Optimize images and assets
- Code splitting and lazy loading

**Database Scaling:**
- Read replicas for read-heavy workloads
- Sharding for write-heavy workloads
- Connection pooling for efficiency
- Query optimization and indexing

**Future Considerations:**
- Multi-region deployment for global users
- Event-driven architecture for decoupling
- Machine learning for personalization
- Real-time features with WebSockets`
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input: ProductInput = body;

    // Validate input with detailed error message
    const missingFields: string[] = [];
    if (!input.productName?.trim()) missingFields.push('productName');
    if (!input.description?.trim()) missingFields.push('description');
    if (!input.targetUsers?.trim()) missingFields.push('targetUsers');
    if (!input.coreFeatures?.trim()) missingFields.push('coreFeatures');

    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      );
    }

    // Set defaults for optional fields
    input.budgetLevel = input.budgetLevel || 'medium';
    input.timeline = input.timeline || '';

    console.log('Generating PRD for:', input.productName);

    // Try LLM first, fallback to intelligent generation
    let prdOutput = await generateWithLLM(input);
    
    if (!prdOutput) {
      console.log('Using intelligent PRD generator');
      prdOutput = generateIntelligentPRD(input);
    }

    // Ensure all required fields exist
    const completeOutput = {
      executiveSummary: prdOutput.executiveSummary || '',
      problemStatement: prdOutput.problemStatement || '',
      targetAudience: prdOutput.targetAudience || input.targetUsers,
      features: prdOutput.features || { must: [], should: [], could: [] },
      architecture: prdOutput.architecture || '',
      techStack: prdOutput.techStack || { frontend: [], backend: [], database: [], devops: [] },
      databaseDesign: prdOutput.databaseDesign || '',
      folderStructure: prdOutput.folderStructure || '',
      apiStructure: prdOutput.apiStructure || '',
      devopsRecommendation: prdOutput.devopsRecommendation || '',
      milestoneTimeline: prdOutput.milestoneTimeline || '',
      riskAnalysis: prdOutput.riskAnalysis || '',
      scalingStrategy: prdOutput.scalingStrategy || ''
    };

    console.log('PRD generation complete');
    return NextResponse.json(completeOutput);

  } catch (error) {
    console.error('PRD Generation Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PRD', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
