import type { ReactNode } from 'react'
import { Container } from '@/components/common/container'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface AppShellProps {
  children: ReactNode
}

const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Components', href: '#components' },
  { label: 'Patterns', href: '#patterns' },
]

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground shadow-xs">
              WS
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight">Web Starter</span>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                Template
              </Badge>
            </div>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Button key={item.href} variant="ghost" size="sm" asChild>
                <a href={item.href}>{item.label}</a>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
              <a href="#contact-form">Get started</a>
            </Button>
            <ThemeToggle />
          </div>
        </Container>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-border/80 py-8">
        <Container className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Reusable React + TypeScript starter template.</p>
          <p>Built with Vite, Tailwind CSS, shadcn/ui, and Playwright.</p>
        </Container>
      </footer>
    </div>
  )
}
