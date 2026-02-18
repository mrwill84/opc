'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { LanguageSwitcher } from '@/components/language-switcher'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { useI18n } from '@/lib/i18n-context'

export function Navigation() {
  const { t } = useI18n()
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-4 border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3" style={{ fontFamily: 'var(--font-pixel)' }}>
              <Image 
                src="/logo.png" 
                alt="OPC.live Logo" 
                width={32} 
                height={32} 
                className="h-8 w-8 object-contain"
              />
              <span className="text-foreground text-base font-bold">OPC.live</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors px-2 py-1 hover:bg-primary/10 border-2 border-transparent hover:border-primary" style={{ fontFamily: 'var(--font-pixel)' }}>
                {t('nav.teams')}
              </Link>
              <Link href="#streams" className="text-sm text-muted-foreground hover:text-primary transition-colors px-2 py-1 hover:bg-primary/10 border-2 border-transparent hover:border-primary" style={{ fontFamily: 'var(--font-pixel)' }}>
                {t('nav.streams')}
              </Link>
              <Link href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors px-2 py-1 hover:bg-primary/10 border-2 border-transparent hover:border-primary" style={{ fontFamily: 'var(--font-pixel)' }}>
                {t('nav.about')}
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <LanguageSwitcher />
            <Button variant="ghost" size="sm" className="hidden sm:flex border-2 border-border hover:border-foreground text-xs" style={{ fontFamily: 'var(--font-pixel)' }}>
              {t('nav.signin')}
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 border-2 border-foreground text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]" style={{ fontFamily: 'var(--font-pixel)' }}>
              {t('nav.start')}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
