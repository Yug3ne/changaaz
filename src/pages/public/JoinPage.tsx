import { ArrowRight, Landmark, ShieldCheck } from "lucide-react"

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

export const JoinPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.16),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:items-start md:px-6">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Landmark className="size-5" />
            </div>
            <div>
              <div className="text-base font-semibold">Join a chama</div>
              <div className="text-sm text-muted-foreground">Invite codes are 6 characters.</div>
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold">Get verified, then contribute.</h1>
            <p className="text-sm text-muted-foreground">
              Confirm your invite, then we will connect your M-Pesa number for
              collections and payouts.
            </p>
          </div>
          <div className="grid gap-3 rounded-2xl border bg-muted/40 p-4 text-sm">
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 size-4 text-primary" />
              Every payout requires admin approval and a live audit trail.
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 size-4 text-primary" />
              Contributions show instantly in your chama ledger.
            </div>
          </div>
        </div>

        <Card className="border-foreground/10">
          <CardHeader>
            <CardTitle className="text-base">Enter invite details</CardTitle>
            <CardDescription>We will text you to confirm.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Invite code
              </label>
              <Input placeholder="CHM-4A2B" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Phone number
              </label>
              <Input placeholder="+254 7xx xxx xxx" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Full name
              </label>
              <Input placeholder="Full name" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Rotation payouts</Badge>
              <Badge variant="outline">Fundraisers</Badge>
              <Badge variant="outline">Member ledger</Badge>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button className="w-full gap-2" asChild>
              <Link to="/app">
                Confirm invite
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Separator />
            <div className="text-sm text-muted-foreground">
              Need help? Ask your admin to resend the code.
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
