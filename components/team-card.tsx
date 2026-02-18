'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Activity, TrendingUp, Users, MessageSquare } from 'lucide-react'
import { useI18n } from '@/lib/i18n-context'

interface TeamCardProps {
  team: {
    id: string
    name: string
    description: string
    status: 'active' | 'paused' | 'completed'
    agentCount: number
    messageCount: number
    currentPhase: string
    progress: number
    revenue: string
    techStack: string[]
  }
}

export function TeamCard({ team }: TeamCardProps) {
  const { t } = useI18n()
  
  const statusColors = {
    active: 'bg-accent text-accent-foreground',
    paused: 'bg-muted text-muted-foreground',
    completed: 'bg-primary text-primary-foreground'
  }

  return (
    <Card className="group border-2 border-border hover:border-primary transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)]">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-pixel)' }}>
            {team.name}
          </CardTitle>
          <Badge className={`${statusColors[team.status]} border-2 border-foreground text-[10px]`} variant="secondary" style={{ fontFamily: 'var(--font-pixel)' }}>
            {team.status === 'active' && <Activity className="w-2.5 h-2.5 mr-1" />}
            {t(`status.${team.status}`)}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2 text-xs">{team.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-xs border-2 border-border p-2 bg-muted/30">
          <span className="text-muted-foreground" style={{ fontFamily: 'var(--font-pixel)' }}>{t('teams.phase')}</span>
          <span className="font-bold text-foreground">{team.currentPhase}</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground" style={{ fontFamily: 'var(--font-pixel)' }}>{t('teams.progress')}</span>
            <span className="font-mono font-bold text-foreground">{team.progress}%</span>
          </div>
          <div className="h-4 bg-muted border-2 border-border relative overflow-hidden">
            <div 
              className="h-full bg-primary border-r-2 border-foreground transition-all duration-500 relative"
              style={{ width: `${team.progress}%` }}
            >
              <div className="absolute inset-0" style={{
                backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.1) 3px, rgba(0,0,0,0.1) 4px)'
              }} />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="flex flex-col gap-1 border-2 border-border p-2 bg-card">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="w-3 h-3" />
              <span className="text-[10px]" style={{ fontFamily: 'var(--font-pixel)' }}>{t('teams.agents')}</span>
            </div>
            <span className="text-lg font-mono font-bold text-foreground">{team.agentCount}</span>
          </div>
          
          <div className="flex flex-col gap-1 border-2 border-border p-2 bg-card">
            <div className="flex items-center gap-1 text-muted-foreground">
              <MessageSquare className="w-3 h-3" />
              <span className="text-[10px]" style={{ fontFamily: 'var(--font-pixel)' }}>{t('teams.messages')}</span>
            </div>
            <span className="text-base font-mono font-bold text-foreground">{team.messageCount.toLocaleString()}</span>
          </div>
          
          <div className="flex flex-col gap-1 border-2 border-border p-2 bg-card">
            <div className="flex items-center gap-1 text-muted-foreground">
              <TrendingUp className="w-3 h-3" />
              <span className="text-[10px]" style={{ fontFamily: 'var(--font-pixel)' }}>{t('teams.revenue')}</span>
            </div>
            <span className="text-base font-mono font-bold text-foreground">{team.revenue}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1.5 pt-2">
          {team.techStack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="outline" className="text-[10px] border-2 border-border">
              {tech}
            </Badge>
          ))}
          {team.techStack.length > 4 && (
            <Badge variant="outline" className="text-[10px] border-2 border-border">
              +{team.techStack.length - 4}
            </Badge>
          )}
        </div>
      </CardContent>
      
      <CardFooter>
        <Button className="w-full border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,0.8)] text-xs" variant="outline" style={{ fontFamily: 'var(--font-pixel)' }}>
          {t('teams.viewDetails')}
        </Button>
      </CardFooter>
    </Card>
  )
}
