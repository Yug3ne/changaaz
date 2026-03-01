import {
  ArrowUpRight,
  CalendarClock,
  Coins,
  CreditCard,
  HandCoins,
  Landmark,
  Users,
} from "lucide-react"

import { AppShell } from "@/components/layout/AppShell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Link } from "react-router"

const chamas = [
  {
    name: "Nyota Women Group",
    members: 24,
    balance: "KES 520,400",
    cycle: "Monthly - 15th",
    status: "Collecting",
  },
  {
    name: "Tujenge Youth",
    members: 18,
    balance: "KES 285,000",
    cycle: "Weekly - Fridays",
    status: "Ready",
  },
  {
    name: "Rafiki Traders",
    members: 30,
    balance: "KES 1,020,500",
    cycle: "Monthly - 2nd",
    status: "Collecting",
  },
]

const recentActivity = [
  {
    title: "KES 8,000 collected",
    subtitle: "Rotation cycle 12",
    time: "2 mins ago",
  },
  {
    title: "Payout approved",
    subtitle: "KES 45,000 to Njeri",
    time: "1 hour ago",
  },
  {
    title: "Fundraiser created",
    subtitle: "School Library Build",
    time: "Yesterday",
  },
]

export const HomePage = () => {
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <section className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardDescription>Total collected</CardDescription>
                <CardTitle className="text-2xl">KES 2.4M</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                <Coins className="size-4 text-primary" />
                +14% this month
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardDescription>Payouts completed</CardDescription>
                <CardTitle className="text-2xl">KES 1.9M</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                <CreditCard className="size-4 text-primary" />
                8 payouts processed
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardDescription>Active members</CardDescription>
                <CardTitle className="text-2xl">72</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4 text-primary" />
                Across 3 chamas
              </CardContent>
            </Card>
          </section>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>My chamas</CardTitle>
                <CardDescription>Track every group you manage.</CardDescription>
              </div>
              <Button size="sm" asChild>
                <Link to="/app/chama">Create chama</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {chamas.map((chama) => (
                <div
                  key={chama.name}
                  className="flex flex-col gap-3 rounded-xl border p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Landmark className="size-4 text-primary" />
                      <div className="font-medium">{chama.name}</div>
                      <Badge variant="secondary">{chama.status}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {chama.members} members - {chama.cycle}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-semibold">{chama.balance}</div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/app/chama">Open</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rotation status</CardTitle>
                <CardDescription>Cycle 12 - collecting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Collected</span>
                  <span className="font-medium">KES 132,000 / 165,000</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-2 w-4/5 rounded-full bg-primary" />
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarClock className="size-4 text-primary" />
                  Next payout in 2 days
                </div>
              </CardContent>
              <CardAction>
                <Badge variant="outline">24 contributions left</Badge>
              </CardAction>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Fundraiser highlights</CardTitle>
                <CardDescription>School Library Build</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Raised</span>
                  <span className="font-medium">KES 305,200</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-2 w-3/5 rounded-full bg-primary" />
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <HandCoins className="size-4 text-primary" />
                  140 contributors
                </div>
              </CardContent>
              <CardAction>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/fundraiser">Share link</Link>
                </Button>
              </CardAction>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick actions</CardTitle>
              <CardDescription>Stay on top of collections.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Button className="w-full justify-between" variant="outline" asChild>
                <Link to="/app/chama">
                  Start collection
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button className="w-full justify-between" variant="outline" asChild>
                <Link to="/app/admin">
                  Request payout
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button className="w-full justify-between" variant="outline" asChild>
                <Link to="/fundraiser">
                  Create fundraiser
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent activity</CardTitle>
              <CardDescription>Latest ledger updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((item) => (
                <div key={item.title} className="space-y-1">
                  <div className="text-sm font-medium">{item.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {item.subtitle}
                  </div>
                  <div className="text-sm text-muted-foreground">{item.time}</div>
                  <Separator className="mt-3" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-muted/40">
            <CardHeader>
              <CardTitle className="text-base">Rotation next turn</CardTitle>
              <CardDescription>Recipient scheduled</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Member</span>
                <span className="font-medium">Sifa A.</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Due date</span>
                <span className="font-medium">Thu, 14 Mar</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Target</span>
                <span className="font-medium">KES 55,000</span>
              </div>
              <Button size="sm" className="mt-3 w-full" asChild>
                <Link to="/app/chama">Review cycle</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
