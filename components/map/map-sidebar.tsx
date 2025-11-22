import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, PieChart, Layers } from "lucide-react"
import { MAP_STATS } from "@/lib/map-data"

export function MapSidebar() {
  return (
    <div className="w-80 flex flex-col gap-6 h-full overflow-y-auto p-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Marina Control</h2>
        <p className="text-xs text-muted-foreground mb-4">Real-time berth management</p>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Find berth or vessel..."
            className="pl-9 rounded-xl bg-secondary/30 border-transparent hover:bg-secondary/50 transition-colors"
          />
        </div>

        <Button variant="outline" className="w-full rounded-xl border-dashed bg-transparent">
          <Filter className="mr-2 h-3 w-3" />
          Filter Map View
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          <PieChart className="h-4 w-4" />
          Overview
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Card className="border-none shadow-sm bg-blue-50/50">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-blue-600">{MAP_STATS.occupied}</div>
              <div className="text-[10px] uppercase font-medium text-blue-600/60 mt-1">Occupied</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-emerald-50/50">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-emerald-600">{MAP_STATS.available}</div>
              <div className="text-[10px] uppercase font-medium text-emerald-600/60 mt-1">Available</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-secondary/20">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
                <span className="font-medium text-muted-foreground">Transit</span>
              </div>
              <span className="font-bold">{MAP_STATS.transit}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                <span className="font-medium text-muted-foreground">Maintenance</span>
              </div>
              <span className="font-bold">{MAP_STATS.maintenance}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
                <span className="font-medium text-muted-foreground">Reserved</span>
              </div>
              <span className="font-bold">{MAP_STATS.reserved}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-auto bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-5 text-primary-foreground shadow-lg shadow-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="h-4 w-4 opacity-80" />
          <h4 className="text-sm font-bold">Capacity Status</h4>
        </div>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-3xl font-bold">{Math.round((MAP_STATS.occupied / MAP_STATS.total) * 100)}%</span>
          <span className="text-xs opacity-70 mb-1.5">Occupancy Rate</span>
        </div>
        <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{ width: `${(MAP_STATS.occupied / MAP_STATS.total) * 100}%` }}
          />
        </div>
        <p className="text-xs opacity-60 mt-3 text-center">Total Capacity: {MAP_STATS.total} Berths</p>
      </div>
    </div>
  )
}
