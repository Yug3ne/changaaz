import type { ReactNode } from "react"
import { Link } from "react-router"
import {
  ArrowUpRight,
  BarChart3,
  Coins,
  HandCoins,
  Landmark,
  Repeat,
  Users,
} from "lucide-react"

import { ModeToggle } from "@/components/mode-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"

type AppShellProps = {
  children: ReactNode
}

export const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />
      <div className="relative mx-auto flex max-w-7xl gap-6 px-4 py-6 md:px-6">
        <aside className="hidden w-64 shrink-0 flex-col gap-5 md:flex">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Landmark className="size-5" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">ChamaFlow</div>
                <div className="text-sm text-muted-foreground">Ledger OS</div>
              </div>
            </div>
            <Badge variant="secondary">Beta</Badge>
          </div>

          <Separator />

          <nav className="flex flex-col gap-1 text-sm">
            <Link
              to="/app"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-foreground transition hover:bg-muted"
            >
              <BarChart3 className="size-4" />
              Overview
            </Link>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground">
              <Coins className="size-4" />
              Ledger
            </div>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground">
              <Repeat className="size-4" />
              Rotations
            </div>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground">
              <HandCoins className="size-4" />
              Fundraisers
            </div>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground">
              <Users className="size-4" />
              Members
            </div>
          </nav>

          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="text-sm">Wallet balance</CardTitle>
              <CardDescription>Payd account overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Available</span>
                <span className="font-medium">KES 1,248,500</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Pending</span>
                <span className="font-medium">KES 72,300</span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                View details
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Next payout</CardTitle>
              <CardDescription>Rotation cycle 12</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">
                <div className="font-medium">Njeri M.</div>
                <div className="text-muted-foreground">KES 45,000 - Thu</div>
              </div>
              <Button size="sm" className="w-full">
                Prepare payout
              </Button>
            </CardContent>
          </Card>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col gap-6">
          <header className="flex flex-col gap-4 rounded-2xl border bg-card/60 p-4 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 flex-col gap-1">
              <div className="text-sm text-muted-foreground">Welcome back</div>
              <div className="text-xl font-semibold">Nyota Women Group</div>
            </div>
            <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center md:justify-end">
              <InputGroup className="md:max-w-xs">
                <InputGroupAddon>
                  <ArrowUpRight className="size-4" />
                </InputGroupAddon>
                <InputGroupInput placeholder="Search chamas, members" />
              </InputGroup>
              <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/join">Invite</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/app/chama">New collection</Link>
              </Button>
                <ModeToggle />
              </div>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  )
}
