import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2, LayoutDashboard, Mail, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/common/container'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.section
      id={id}
      className="scroll-mt-24 py-12 sm:py-16"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <Container>
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          <p className="text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
        </div>
        {children}
      </Container>
    </motion.section>
  )
}

function ColorSwatch({ name, variable, className }: { name: string; variable: string; className: string }) {
  return (
    <div className="space-y-2">
      <div className={`h-16 rounded-lg border border-border shadow-xs ${className}`} />
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="font-mono text-xs text-muted-foreground">{variable}</p>
      </div>
    </div>
  )
}

export function DesignSystemReference() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [notifications, setNotifications] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pb-8">
      <section id="overview" className="border-b border-border/80 bg-muted/20 py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-3xl space-y-6">
              <Badge variant="secondary" className="w-fit">Design system reference</Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  A clean foundation for real product work.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  This page demonstrates the starter template’s visual language, core components,
                  and interaction patterns. It is intentionally separated from application logic so
                  it can be removed or replaced when you start building.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <a href="#components">
                    Explore components <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#contact-form">View form pattern</a>
                </Button>
              </div>
            </div>

            <Card className="shadow-md">
              <CardHeader>
                <CardDescription>Template principles</CardDescription>
                <CardTitle className="text-xl">Built for reuse</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    icon: LayoutDashboard,
                    title: 'Composable structure',
                    text: 'UI primitives, layout, and feature code stay separated.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Accessible defaults',
                    text: 'Focus states, labels, semantics, and contrast are built in.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Practical quality checks',
                    text: 'Linting, type checks, builds, and Playwright tests are wired in.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="mt-0.5 rounded-md bg-primary/10 p-2 text-primary">
                      <item.icon className="size-4" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-sm leading-6 text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      <Section
        id="tokens"
        eyebrow="Foundations"
        title="Design tokens"
        description="Neutral surfaces, a restrained primary accent, and semantic tokens keep the system adaptable across product types."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <ColorSwatch name="Background" variable="--background" className="bg-background" />
          <ColorSwatch name="Card" variable="--card" className="bg-card" />
          <ColorSwatch name="Primary" variable="--primary" className="bg-primary" />
          <ColorSwatch name="Secondary" variable="--secondary" className="bg-secondary" />
          <ColorSwatch name="Muted" variable="--muted" className="bg-muted" />
        </div>
      </Section>

      <Separator />

      <Section
        id="typography"
        eyebrow="Foundations"
        title="Typography"
        description="A clear type scale with deliberate hierarchy. Headings are tight and balanced; body text is readable and calm."
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardContent className="space-y-6 p-6 sm:p-8">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">Display</p>
                <p className="text-4xl font-semibold tracking-tight sm:text-5xl">Build with clarity.</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">Heading</p>
                <p className="text-2xl font-semibold tracking-tight">Section heading / 24-30px</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">Body</p>
                <p className="max-w-2xl leading-7 text-muted-foreground">
                  Body copy uses comfortable line height and muted contrast for supporting text.
                  Reserve strong color for primary content and actions.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">Mono</p>
                <p className="font-mono text-sm text-muted-foreground">npm run dev · npm run build · npm run test:e2e</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Spacing rhythm</CardTitle>
              <CardDescription>Consistent spacing keeps layouts calm and scannable.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[['4px', 'Micro'], ['8px', 'Compact'], ['16px', 'Default'], ['24px', 'Section'], ['48px', 'Major']].map(
                ([size, label]) => (
                  <div key={size} className="flex items-center gap-3">
                    <div className="h-2 rounded bg-primary/70" style={{ width: size }} />
                    <span className="w-14 font-mono text-xs text-muted-foreground">{size}</span>
                    <span className="text-sm">{label}</span>
                  </div>
                ),
              )}
            </CardContent>
          </Card>
        </div>
      </Section>

      <Separator />

      <Section
        id="components"
        eyebrow="Components"
        title="Core UI primitives"
        description="Buttons, badges, inputs, and interactive controls share consistent radius, focus, and state behavior."
      >
        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Primary, secondary, outline, ghost, and destructive actions.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button disabled>Disabled</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status & identity</CardTitle>
              <CardDescription>Badges and avatars for common product interfaces.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Critical</Badge>
              </div>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarFallback>AR</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">Alex Rivera</p>
                  <p className="text-sm text-muted-foreground">Product Designer</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tabs</CardTitle>
              <CardDescription>Useful for settings, dashboards, and content organization.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="rounded-md border bg-muted/20 p-4 text-sm text-muted-foreground">
                  Summary content with clear spacing and readable contrast.
                </TabsContent>
                <TabsContent value="activity" className="rounded-md border bg-muted/20 p-4 text-sm text-muted-foreground">
                  Activity feeds, logs, and audit trails fit naturally here.
                </TabsContent>
                <TabsContent value="settings" className="rounded-md border bg-muted/20 p-4 text-sm text-muted-foreground">
                  Configuration panels can reuse the same primitives and spacing.
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dialog</CardTitle>
              <CardDescription>Modal interactions for confirmations and focused tasks.</CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Open dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Invite teammate</DialogTitle>
                    <DialogDescription>
                      Send an invitation to collaborate on this workspace.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-2">
                    <Label htmlFor="invite-email">Email address</Label>
                    <Input id="invite-email" type="email" placeholder="name@company.com" />
                  </div>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Send invite</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Separator />

      <Section
        id="patterns"
        eyebrow="Patterns"
        title="Form and content patterns"
        description="Common product patterns with labels, validation-friendly structure, and responsive behavior."
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
          <Card id="contact-form">
            <CardHeader>
              <CardTitle>Contact form</CardTitle>
              <CardDescription>A simple, accessible form pattern for real applications.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={onSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you are building..."
                    required
                  />
                </div>
                <div className="flex items-center justify-between rounded-md border p-3">
                  <div className="space-y-0.5">
                    <Label htmlFor="notifications" className="text-sm">Product updates</Label>
                    <p className="text-xs text-muted-foreground">Receive occasional template updates.</p>
                  </div>
                  <Switch
                    id="notifications"
                    checked={notifications}
                    onCheckedChange={setNotifications}
                    aria-label="Enable product updates"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Button type="submit">
                    <Mail className="size-4" />
                    Send message
                  </Button>
                  {submitted && (
                    <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
                      Form submitted locally.
                    </p>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardDescription>Dashboard card</CardDescription>
                <CardTitle>Weekly active users</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-3xl font-semibold tracking-tight">2,840</p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">+12.4%</span> from last week. Use
                  cards for metrics, summaries, and grouped actions.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">View report</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Responsive layout note</CardTitle>
                <CardDescription>Designed to adapt from mobile to desktop.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-muted-foreground">
                Components use fluid widths, sensible max widths, and breakpoint-aware composition.
                Validate layouts at common mobile and desktop sizes with Playwright.
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  )
}
