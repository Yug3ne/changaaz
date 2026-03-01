import type { ReactNode } from "react"
import { Link } from "react-router"
import { ArrowRight, Landmark, ShieldCheck, Sparkles } from "lucide-react"

import { ModeToggle } from "@/components/mode-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type MarketingLayoutProps = {
  children: ReactNode
}

export const MarketingLayout = ({ children }: MarketingLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.18),transparent_50%)]" />
      <div className="relative">
        <header className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Landmark className="size-5" />
            </div>
            <div>
              <div className="text-base font-semibold">ChamaFlow</div>
              <div className="text-sm text-muted-foreground">Digitize your rotation</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
              <Link to="/" className="hover:text-foreground">
                How it works
              </Link>
              <Link to="/" className="hover:text-foreground">
                Security
              </Link>
              <Link to="/" className="hover:text-foreground">
                Pricing
              </Link>
            </nav>
            <Button variant="outline" size="sm" asChild>
              <Link to="/join">Join chama</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/app">Go to app</Link>
            </Button>
            <ModeToggle />
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Payd + M-Pesa</Badge>
                <Badge variant="outline">Realtime ledger</Badge>
                <Badge variant="outline">Convex-powered</Badge>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                  Every rotation, fundraiser, and payout in one calm ledger.
                </h1>
                <p className="text-base text-muted-foreground md:text-lg">
                  ChamaFlow brings your merry-go-round and contributions together.
                  Collect, pay out, and reconcile automatically with live balances.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button className="gap-2">
                  Start a chama
                  <ArrowRight className="size-4" />
                </Button>
                <Button variant="outline">See a demo ledger</Button>
              </div>
              <Separator />
              <div className="grid gap-4 text-sm text-muted-foreground md:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" />
                  Auto STK collections
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  Two-step payouts
                </div>
                <div className="flex items-center gap-2">
                  <Landmark className="size-4 text-primary" />
                  Single Payd wallet
                </div>
              </div>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
