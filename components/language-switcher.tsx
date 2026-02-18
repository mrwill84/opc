'use client'

import { useI18n } from '@/lib/i18n-context'
import { Button } from '@/components/ui/button'
import { Languages } from 'lucide-react'

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
      className="gap-2 border-2 border-border hover:border-foreground font-mono text-xs"
    >
      <Languages className="w-3 h-3" />
      <span>{locale === 'en' ? '中文' : 'EN'}</span>
    </Button>
  )
}
