import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  HandCoins,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react"

import { MarketingLayout } from "@/components/layout/MarketingLayout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Link } from "react-router"

export const LandingPage = () => {
  return (
    <MarketingLayout>
      <div className="space-y-6">
        <Card className="border-foreground/10">
          <CardHeader>
            <CardTitle className="text-lg">Live chama pulse</CardTitle>
            <CardDescription>Realtime balances with Payd automation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-3 rounded-xl border bg-muted/40 p-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Landmark className="size-4 text-primary" />
                  Nyota Women Group
                </div>
                <Badge variant="secondary">Collecting</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Collected this cycle</span>
                  <span>KES 132,000</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-2 w-4/5 rounded-full bg-primary" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Next payout in 2 days
                </div>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border p-4">
                <div className="text-sm text-muted-foreground">Wallet balance</div>
                <div className="mt-2 text-2xl font-semibold">KES 1.2M</div>
                <div className="mt-1 text-sm text-muted-foreground">Across 12 chamas</div>
              </div>
              <div className="rounded-xl border p-4">
                <div className="text-sm text-muted-foreground">Payout approvals</div>
                <div className="mt-2 text-2xl font-semibold">3 pending</div>
                <div className="mt-1 text-sm text-muted-foreground">KES 210,000 total</div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground">
              Syncs with M-Pesa via Payd in under 5 seconds.
            </div>
            <Button size="sm" asChild>
              <Link to="/app">Explore demo</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="border-foreground/10">
          <CardHeader>
            <CardTitle className="text-base">Join your chama</CardTitle>
            <CardDescription>Enter your invite code or phone</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-2">
              <Input placeholder="Invite code" />
              <Input placeholder="Phone number" />
            </div>
            <Button className="w-full" asChild>
              <Link to="/join">Continue</Link>
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              New to chamas? Start a new group below.
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-3 md:grid-cols-2">
          <Card className="border-foreground/10">
            <CardHeader>
              <CardTitle className="text-base">Why chamas stay on track</CardTitle>
              <CardDescription>Instant visibility for every member</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Ledger updates after every collection.
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Automatic receipts per member.
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Rotation order and payout history.
              </div>
            </CardContent>
          </Card>
          <Card className="border-foreground/10">
            <CardHeader>
              <CardTitle className="text-base">Built for admins</CardTitle>
              <CardDescription>Two-step approvals with audit trail</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" />
                Super-admin approvals and reviews.
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="size-4 text-primary" />
                Payouts issued directly to M-Pesa.
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="size-4 text-primary" />
                Member trust through transparent records.
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-foreground/10">
          <CardHeader>
            <CardTitle className="text-base">Everything your chama needs</CardTitle>
            <CardDescription>Collections, payouts, and fundraising together</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm md:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border p-3">
              <Smartphone className="size-5 text-primary" />
              STK push collections, no spreadsheets.
            </div>
            <div className="flex items-center gap-3 rounded-xl border p-3">
              <HandCoins className="size-5 text-primary" />
              Fundraiser links for public giving.
            </div>
            <div className="flex items-center gap-3 rounded-xl border p-3">
              <Users className="size-5 text-primary" />
              Member roles and invite codes.
            </div>
            <div className="flex items-center gap-3 rounded-xl border p-3">
              <ArrowUpRight className="size-5 text-primary" />
              Real-time ledgers and exportable history.
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground">
              Start with a single chama, scale to your community.
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/fundraiser">Read the plan</Link>
            </Button>
          </CardFooter>
        </Card>

        <div className="rounded-2xl border bg-muted/40 p-5">
          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <div className="text-sm text-muted-foreground">Ready to digitize?</div>
              <div className="text-2xl font-semibold">Start your chama in minutes.</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Invite members, set the contribution amount, and go live.
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" asChild>
                <Link to="/app/admin">Book a walkthrough</Link>
              </Button>
              <Button asChild>
                <Link to="/app">Get started</Link>
              </Button>
            </div>
          </div>
        </div>
        <Separator />
        <div className="grid gap-4 text-sm text-muted-foreground md:grid-cols-3">
          <div>Payd-powered collections & payouts.</div>
          <div>Ledger updates within seconds.</div>
          <div>Trusted by Kenyan chama leaders.</div>
        </div>
      </div>
    </MarketingLayout>
  )
}
