import { ArrowRight, Landmark, Lock, PhoneCall, Wallet } from "lucide-react"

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

export const PublicContributePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.14),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:items-start md:px-6">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Landmark className="size-5" />
            </div>
            <div>
              <div className="text-base font-semibold">School Fundraiser</div>
              <div className="text-sm text-muted-foreground">Nyota Women Group</div>
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold">Support a new library build.</h1>
            <p className="text-sm text-muted-foreground">
              Contributions go directly to the chama ledger and the recipient
              sees confirmation in real time.
            </p>
          </div>
          <div className="rounded-2xl border bg-muted/40 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Target</span>
              <span className="font-medium">KES 500,000</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-muted">
              <div className="h-2 w-3/5 rounded-full bg-primary" />
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
              <span>KES 305,200 raised</span>
              <span>14 days left</span>
            </div>
          </div>
          <div className="grid gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Lock className="size-4 text-primary" />
              Secure STK push via Payd + M-Pesa.
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="size-4 text-primary" />
              Ledger updates instantly after confirmation.
            </div>
            <div className="flex items-center gap-2">
              <PhoneCall className="size-4 text-primary" />
              You receive a receipt on your phone.
            </div>
          </div>
        </div>

        <Card className="border-foreground/10">
          <CardHeader>
            <CardTitle className="text-base">Contribute now</CardTitle>
            <CardDescription>We will send an STK prompt.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Amount (KES)
              </label>
              <Input placeholder="e.g. 500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Phone number
              </label>
              <Input placeholder="+254 7xx xxx xxx" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Name (optional)
              </label>
              <Input placeholder="Full name" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">KES 500</Badge>
              <Badge variant="outline">KES 1,000</Badge>
              <Badge variant="outline">KES 5,000</Badge>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button className="w-full gap-2" asChild>
              <Link to="/app">
                Send STK prompt
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Separator />
            <div className="text-sm text-muted-foreground">
              Contributions are processed in real time.
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
