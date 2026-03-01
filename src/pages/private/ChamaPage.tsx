import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Coins,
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

const members = [
  { name: "Njeri Mutiso", role: "Admin", phone: "+254 712 000 114" },
  { name: "Sifa A.", role: "Member", phone: "+254 734 820 911" },
  { name: "Wairimu J.", role: "Member", phone: "+254 701 559 421" },
  { name: "Aisha T.", role: "Member", phone: "+254 799 130 882" },
]

const transactions = [
  { title: "KES 4,000 collected", meta: "Cycle 12 - Mary A.", status: "Completed" },
  { title: "KES 45,000 payout", meta: "Approved by Njeri", status: "Processing" },
  { title: "KES 1,000 fee", meta: "M-Pesa charges", status: "Completed" },
]

export const ChamaPage = () => {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border bg-card/60 p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Landmark className="size-5 text-primary" />
              <h1 className="text-2xl font-semibold">Nyota Women Group</h1>
              <Badge variant="secondary">Active</Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              Monthly contributions - KES 5,000 each member
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/join">Invite members</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/app">Collect now</Link>
            </Button>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader>
              <CardDescription>Current balance</CardDescription>
              <CardTitle className="text-2xl">KES 520,400</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <Coins className="size-4 text-primary" />
              +KES 82,000 this cycle
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Next payout</CardDescription>
              <CardTitle className="text-2xl">KES 45,000</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="size-4 text-primary" />
              Thu - Sifa A.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Members paid</CardDescription>
              <CardTitle className="text-2xl">18 / 24</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 text-primary" />
              6 pending STK
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Fundraisers active</CardDescription>
              <CardTitle className="text-2xl">2</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
              <HandCoins className="size-4 text-primary" />
              KES 305,200 raised
            </CardContent>
          </Card>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Ledger activity</CardTitle>
                <CardDescription>Recent transactions</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/app/admin">Export</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {transactions.map((item) => (
                <div key={item.title} className="rounded-xl border p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">{item.title}</div>
                    <Badge variant="outline">{item.status}</Badge>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {item.meta}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Members</CardTitle>
                <CardDescription>Roles and contact numbers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {members.map((member) => (
                  <div key={member.name} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{member.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {member.phone}
                      </div>
                    </div>
                    <Badge variant={member.role === "Admin" ? "secondary" : "outline"}>
                      {member.role}
                    </Badge>
                  </div>
                ))}
              </CardContent>
              <CardAction>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to="/app">Manage members</Link>
                </Button>
              </CardAction>
            </Card>

            <Card className="bg-muted/40">
              <CardHeader>
                <CardTitle>Rotation schedule</CardTitle>
                <CardDescription>Cycle 12 timeline</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Collecting ends</span>
                  <span className="font-medium">Wed, 13 Mar</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Payout date</span>
                  <span className="font-medium">Thu, 14 Mar</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="size-4 text-primary" />
                  6 members pending contributions
                </div>
              </CardContent>
              <CardAction>
                <Button size="sm" className="w-full" asChild>
                  <Link to="/app">
                    View rotation
                    <ArrowUpRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardAction>
            </Card>
          </div>
        </div>
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <div>Last sync with Payd 2 minutes ago.</div>
          <div>All balances updated in real time.</div>
        </div>
      </div>
    </AppShell>
  )
}
