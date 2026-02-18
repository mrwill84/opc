import type { Metadata } from 'next'
import { Space_Mono, Press_Start_2P, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { I18nProvider } from '@/lib/i18n-context'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const _spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: '--font-mono-readable' });
const _pressStart = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: '--font-pixel' });
const _inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'OPC.live - One Person Company AI Teams Building in Public',
  description: 'Watch AI agent teams collaborate to build real SaaS products for one-person companies. Monetize AI conversations, track multi-team portfolios, and build transparently at opc.live.',
  generator: 'v0.app',
  manifest: '/manifest.json',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/logo.png',
        type: 'image/png',
        sizes: '1024x1024',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_inter.variable} ${_spaceMono.variable} ${_pressStart.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>
            {children}
          </I18nProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
