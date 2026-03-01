import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Users,
} from "lucide-react"

import { AppShell } from "@/components/layout/AppShell"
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
import { Separator } from "@/components/ui/separator"
import { Link } from "react-router"

const approvals = [
  {
    title: "KES 45,000 payout",
    chama: "Nyota Women Group",
    requester: "Njeri M.",
    status: "Pending approval",
  },
  {
    title: "KES 20,000 payout",
    chama: "Tujenge Youth",
    requester: "Alex K.",
    status: "Pending approval",
  },
]

const failedTransfers = [
  {
    title: "KES 8,000 payout",
    chama: "Rafiki Traders",
    requester: "Aisha T.",
    status: "Requires review",
  },
]

export const AdminPage = () => {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border bg-card/60 p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary" />
              <h1 className="text-2xl font-semibold">Super-admin approvals</h1>
            </div>
            <div className="text-sm text-muted-foreground">
              Review and approve payouts before they leave Payd.
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/app">Export reports</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/app">Review Payd balance</Link>
            </Button>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardDescription>Pending approvals</CardDescription>
              <CardTitle className="text-2xl">2</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 text-primary" />
              KES 65,000 awaiting
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Paid out today</CardDescription>
              <CardTitle className="text-2xl">KES 120,000</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <CreditCard className="size-4 text-primary" />
              5 payouts sent
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Active admins</CardDescription>
              <CardTitle className="text-2xl">14</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="size-4 text-primary" />
              Across 8 chamas
            </CardContent>
          </Card>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Approvals queue</CardTitle>
                <CardDescription>Awaiting super-admin action</CardDescription>
              </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/app/admin">View all</Link>
            </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {approvals.map((item) => (
                <div key={item.title} className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{item.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.chama} - Requested by {item.requester}
                      </div>
                    </div>
                    <Badge variant="secondary">{item.status}</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" asChild>
                      <Link to="/app">Approve</Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/app">Review details</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Approvals sync with Payd instantly.
              </div>
              <Button variant="outline" size="sm" className="gap-2" asChild>
                <Link to="/app/admin">
                  Bulk actions
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exceptions</CardTitle>
                <CardDescription>Failed or flagged payouts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {failedTransfers.map((item) => (
                  <div key={item.title} className="rounded-xl border border-destructive/40 p-3">
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.chama} - {item.requester}
                    </div>
                    <Badge variant="destructive" className="mt-2">
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/40">
              <CardHeader>
                <CardTitle>Operational notes</CardTitle>
                <CardDescription>Admin checklist</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  Verify wallet balance before batch payouts.
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  Confirm two approvals for large amounts.
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  Check exceptions daily.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <div>Payd balance checked 10 minutes ago.</div>
          <div>All approvals logged in the ledger.</div>
        </div>
      </div>
    </AppShell>
  )
}
