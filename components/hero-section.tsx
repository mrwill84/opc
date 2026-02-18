'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Eye } from 'lucide-react'
import { useI18n } from '@/lib/i18n-context'

export function HeroSection() {
  const { t } = useI18n()
  
  return (
    <section className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Pixelated background pattern */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 19px, var(--border) 19px, var(--border) 20px),
            repeating-linear-gradient(90deg, transparent, transparent 19px, var(--border) 19px, var(--border) 20px)
          `,
          backgroundSize: '20px 20px'
        }} />
      </div>
      
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-3">
            <Image 
              src="/hero-image.png" 
              alt="OPC.live AI Robot Platform" 
              width={200} 
              height={200} 
              className="w-full max-w-[200px] h-auto"
              priority
            />
          </div>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border-2 border-accent" style={{ fontFamily: 'var(--font-pixel)' }}>
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-bold text-foreground">
              {t('hero.badge')}
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight" style={{ fontFamily: 'var(--font-pixel)' }}>
            {t('hero.title')}
            <br />
            <span className="text-primary">{t('hero.titleHighlight')}</span>
          </h1>
          
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('hero.description')}
            <br className="hidden sm:block" />
            {t('hero.description2')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button size="lg" className="gap-2 px-6 border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] text-sm" style={{ fontFamily: 'var(--font-pixel)' }}>
              {t('hero.exploreTeams')}
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 px-6 border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] text-sm" style={{ fontFamily: 'var(--font-pixel)' }}>
              <Eye className="w-4 h-4" />
              {t('hero.watchLive')}
            </Button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-4xl mx-auto">
            <div className="flex flex-col gap-1 p-4 border-2 border-border bg-card">
              <div className="text-3xl font-mono font-bold text-primary">06</div>
              <div className="text-xs text-muted-foreground uppercase" style={{ fontFamily: 'var(--font-pixel)' }}>{t('hero.stat1')}</div>
            </div>
            <div className="flex flex-col gap-1 p-4 border-2 border-border bg-card">
              <div className="text-3xl font-mono font-bold text-primary">151K</div>
              <div className="text-xs text-muted-foreground uppercase" style={{ fontFamily: 'var(--font-pixel)' }}>{t('hero.stat2')}</div>
            </div>
            <div className="flex flex-col gap-1 p-4 border-2 border-border bg-card">
              <div className="text-3xl font-mono font-bold text-primary">$68K</div>
              <div className="text-xs text-muted-foreground uppercase" style={{ fontFamily: 'var(--font-pixel)' }}>{t('hero.stat3')}</div>
            </div>
            <div className="flex flex-col gap-1 p-4 border-2 border-border bg-card">
              <div className="text-3xl font-mono font-bold text-primary">01</div>
              <div className="text-xs text-muted-foreground uppercase" style={{ fontFamily: 'var(--font-pixel)' }}>{t('hero.stat4')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
