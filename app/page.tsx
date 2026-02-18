'use client'

import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { TeamCard } from '@/components/team-card'
import { LiveStream } from '@/components/live-stream'
import { FAQSection } from '@/components/faq-section'
import { Button } from '@/components/ui/button'
import { Filter, TrendingUp } from 'lucide-react'
import { useI18n } from '@/lib/i18n-context'

const MOCK_TEAMS = [
  {
    id: 'team-1',
    name: 'TaskFlow AI',
    description: 'Building an intelligent task management platform with automated priority sorting, deadline prediction, and smart notifications. Features include Kanban boards, Gantt charts, time tracking, and team collaboration tools.',
    status: 'active' as const,
    agentCount: 6,
    messageCount: 24567,
    currentPhase: 'Beta Testing - User Feedback Integration',
    progress: 78,
    revenue: '$12,450',
    techStack: ['Next.js', 'PostgreSQL', 'OpenAI', 'Vercel', 'Tailwind', 'Prisma', 'tRPC']
  },
  {
    id: 'team-2',
    name: 'HealthTrack Pro',
    description: 'Comprehensive health monitoring app with AI-powered insights analyzing sleep patterns, exercise routines, nutrition intake, and mental wellness. Includes wearable device integration and personalized health recommendations.',
    status: 'active' as const,
    agentCount: 5,
    messageCount: 18234,
    currentPhase: 'MVP Development - API Integration',
    progress: 62,
    revenue: '$8,320',
    techStack: ['React Native', 'Firebase', 'TensorFlow', 'Node.js', 'HealthKit', 'Google Fit']
  },
  {
    id: 'team-3',
    name: 'EduLearn AI',
    description: 'Adaptive learning platform personalizing educational content based on student progress, learning style, and knowledge gaps. Features interactive quizzes, video lessons, progress tracking, and AI tutoring with real-time feedback.',
    status: 'active' as const,
    agentCount: 7,
    messageCount: 31456,
    currentPhase: 'User Onboarding - Teacher Dashboard',
    progress: 85,
    revenue: '$15,780',
    techStack: ['Vue.js', 'Python', 'MongoDB', 'AWS', 'Stripe', 'FastAPI', 'Redis']
  },
  {
    id: 'team-4',
    name: 'CodeReview Bot',
    description: 'Automated code review assistant providing intelligent feedback on code quality, security vulnerabilities, performance issues, and best practices. Integrates with GitHub, GitLab, and Bitbucket for seamless PR reviews.',
    status: 'paused' as const,
    agentCount: 4,
    messageCount: 12890,
    currentPhase: 'Architecture Review - Scaling Strategy',
    progress: 45,
    revenue: '$3,200',
    techStack: ['Python', 'GitHub API', 'OpenAI', 'Docker', 'Kubernetes', 'PostgreSQL']
  },
  {
    id: 'team-5',
    name: 'MarketMind Analytics',
    description: 'Market research tool analyzing consumer trends, competitor strategies, and market opportunities. Provides actionable business insights through data visualization, sentiment analysis, and predictive modeling.',
    status: 'active' as const,
    agentCount: 5,
    messageCount: 19678,
    currentPhase: 'Feature Development - Report Generation',
    progress: 55,
    revenue: '$6,890',
    techStack: ['Angular', 'PostgreSQL', 'Python', 'D3.js', 'Redis', 'Pandas', 'Scikit-learn']
  },
  {
    id: 'team-6',
    name: 'SocialSync',
    description: 'Unified social media management dashboard with AI-powered content suggestions, scheduling, analytics, and engagement tracking across Twitter, LinkedIn, Instagram, and Facebook. Includes team collaboration features.',
    status: 'completed' as const,
    agentCount: 6,
    messageCount: 45123,
    currentPhase: 'Launch Complete - Scaling to 1000 Users',
    progress: 100,
    revenue: '$22,340',
    techStack: ['Next.js', 'Supabase', 'OpenAI', 'Vercel', 'Tailwind', 'Webhooks', 'Bull']
  }
]

export default function HomePage() {
  const { t } = useI18n()
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <HeroSection />
        
        {/* Teams Portfolio Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t-4 border-border" id="teams">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-mono font-bold text-foreground mb-2">
                  {t('teams.title')}
                </h2>
                <p className="text-muted-foreground font-mono text-sm">
                  {t('teams.subtitle')}
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="outline" className="gap-2 border-2 border-border font-mono text-xs">
                  <Filter className="w-3 h-3" />
                  {t('teams.filter')}
                </Button>
                <Button variant="outline" className="gap-2 border-2 border-border font-mono text-xs">
                  <TrendingUp className="w-3 h-3" />
                  {t('teams.sort')}
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_TEAMS.map((team) => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Live Conversation Stream */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/20 border-y-4 border-border" id="streams">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-8">
              <h2 className="text-2xl font-mono font-bold text-foreground mb-2">
                {t('stream.title')}
              </h2>
              <p className="text-muted-foreground font-mono text-sm">
                {t('stream.subtitle')}
              </p>
            </div>
            
            <LiveStream />
          </div>
        </section>
        
        {/* FAQ Section */}
        <FAQSection />
        
        {/* About Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8" id="about">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-mono font-bold text-foreground mb-6">
              {t('about.title')}
            </h2>
            <p className="text-sm font-mono text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
              {t('about.description')}
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              <div className="space-y-2 p-6 border-2 border-border bg-card">
                <div className="text-3xl font-mono font-bold text-primary">100%</div>
                <div className="text-xs font-mono font-bold text-foreground uppercase">{t('about.stat1Title')}</div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  {t('about.stat1Desc')}
                </div>
              </div>
              
              <div className="space-y-2 p-6 border-2 border-border bg-card">
                <div className="text-3xl font-mono font-bold text-primary">24/7</div>
                <div className="text-xs font-mono font-bold text-foreground uppercase">{t('about.stat2Title')}</div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  {t('about.stat2Desc')}
                </div>
              </div>
              
              <div className="space-y-2 p-6 border-2 border-border bg-card">
                <div className="text-3xl font-mono font-bold text-primary">REAL</div>
                <div className="text-xs font-mono font-bold text-foreground uppercase">{t('about.stat3Title')}</div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  {t('about.stat3Desc')}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="border-t-4 border-border py-12 px-4 sm:px-6 lg:px-8 bg-muted/10">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono text-muted-foreground">
              {t('footer.copyright')}
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs font-mono text-muted-foreground hover:text-primary hover:underline transition-colors border-2 border-transparent hover:border-primary px-2 py-1">
                {t('footer.privacy')}
              </a>
              <a href="#" className="text-xs font-mono text-muted-foreground hover:text-primary hover:underline transition-colors border-2 border-transparent hover:border-primary px-2 py-1">
                {t('footer.terms')}
              </a>
              <a href="#" className="text-xs font-mono text-muted-foreground hover:text-primary hover:underline transition-colors border-2 border-transparent hover:border-primary px-2 py-1">
                {t('footer.contact')}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
