import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Berth } from "@/lib/map-data"
import { User, Anchor, Ruler, Calendar, FileText, MessageSquare } from "lucide-react"

interface BerthDetailsDialogProps {
  berth: Berth | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const STATUS_COLORS = {
  occupied: "bg-blue-500",
  available: "bg-green-500",
  transit: "bg-orange-500",
  maintenance: "bg-red-500",
  reserved: "bg-yellow-500",
}

export function BerthDetailsDialog({ berth, open, onOpenChange }: BerthDetailsDialogProps) {
  if (!berth) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center justify-between pr-4">
            <DialogTitle className="text-2xl font-bold">Berth {berth.number}</DialogTitle>
            <Badge className={STATUS_COLORS[berth.status]}>{berth.status.toUpperCase()}</Badge>
          </div>
          <DialogDescription>
            Section {berth.section} • {berth.type.toUpperCase()} Class
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Dimensions</p>
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4" />
                <span className="font-semibold">{berth.dimensions}</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Max Draft</p>
              <div className="flex items-center gap-2">
                <Anchor className="h-4 w-4" />
                <span className="font-semibold">3.5m</span>
              </div>
            </div>
          </div>

          <Separator />

          {berth.boat ? (
            <div className="space-y-3">
              <h3 className="font-semibold">Current Vessel</h3>
              <div className="flex items-start gap-4 rounded-lg border p-3">
                <div className="h-12 w-12 rounded bg-muted/50 flex items-center justify-center text-2xl">⛵</div>
                <div className="grid gap-1">
                  <p className="font-medium leading-none">{berth.boat.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {berth.boat.type} • {berth.boat.length}m
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>
                  Owned by <span className="font-medium text-foreground">{berth.boat.owner}</span>
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <p className="text-muted-foreground">No vessel currently assigned</p>
              <Button variant="outline" className="mt-4 bg-transparent">
                Assign Vessel
              </Button>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2">
            <Button className="w-full" variant="default">
              <FileText className="mr-2 h-4 w-4" />
              Invoice
            </Button>
            <Button className="w-full bg-transparent" variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" />
              Message
            </Button>
            <Button className="w-full bg-transparent" variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              History
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
