import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Anchor, Plus, Search, MapIcon, LayoutGrid, List } from "lucide-react"
import { MOCK_BERTHS } from "@/lib/map-data"
import Link from "next/link"

export default function BerthsPage() {
  const stats = {
    total: MOCK_BERTHS.length,
    occupied: MOCK_BERTHS.filter((b) => b.status === "occupied").length,
    available: MOCK_BERTHS.filter((b) => b.status === "available").length,
    maintenance: MOCK_BERTHS.filter((b) => b.status === "maintenance").length,
  }

  const occupancyRate = ((stats.occupied / stats.total) * 100).toFixed(1)

  const statusVariant = (status: string) => {
    switch (status) {
      case "occupied":
        return "info"
      case "available":
        return "success"
      case "maintenance":
        return "destructive"
      case "reserved":
        return "warning"
      case "transit":
        return "warning"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Berth Management</h1>
          <p className="text-muted-foreground">Manage marina allocations and status</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild className="rounded-full border-dashed bg-transparent">
            <Link href="/map">
              <MapIcon className="mr-2 h-4 w-4" />
              View Visual Map
            </Link>
          </Button>
          <Button className="shadow-lg shadow-primary/20 rounded-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Berth
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-gradient-to-br from-primary to-primary/90 text-white p-6 rounded-2xl shadow-lg shadow-primary/20 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-primary-foreground/70 text-xs font-bold uppercase tracking-wider">Occupancy Rate</p>
            <Anchor className="h-5 w-5 opacity-50" />
          </div>
          <div>
            <p className="text-4xl font-bold mb-1">{occupancyRate}%</p>
            <div className="h-1.5 bg-white/20 rounded-full overflow-hidden w-full">
              <div className="h-full bg-white rounded-full" style={{ width: `${occupancyRate}%` }} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 dark:hover:border-emerald-500/30 transition-all flex flex-col justify-between">
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Available Spots</p>
          <div>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{stats.available}</p>
            <p className="text-xs text-muted-foreground mt-1">Ready for booking</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 dark:hover:border-blue-500/30 transition-all flex flex-col justify-between">
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Occupied</p>
          <div>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.occupied}</p>
            <p className="text-xs text-muted-foreground mt-1">Current residents</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-rose-500/20 dark:hover:border-rose-500/30 transition-all flex flex-col justify-between">
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Maintenance</p>
          <div>
            <p className="text-3xl font-bold text-rose-600 dark:text-rose-400">{stats.maintenance}</p>
            <p className="text-xs text-muted-foreground mt-1">Unavailable</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-[300px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search berth number..."
              className="pl-10 bg-white dark:bg-slate-800 rounded-xl border-transparent shadow-sm"
            />
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] bg-white dark:bg-slate-800 rounded-xl border-transparent shadow-sm">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="occupied">Occupied</SelectItem>
              <SelectItem value="available">Available</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl shadow-sm border border-transparent">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-secondary text-primary">
              <List className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground">
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border-none shadow-soft bg-white dark:bg-slate-900 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="pl-6">Berth Number</TableHead>
              <TableHead>Section</TableHead>
              <TableHead>Size Class</TableHead>
              <TableHead>Dimensions</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assigned Boat</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_BERTHS.slice(0, 15).map((berth) => (
              <TableRow key={berth.id}>
                <TableCell className="pl-6 font-bold font-mono text-primary">{berth.number}</TableCell>
                <TableCell>{berth.section}</TableCell>
                <TableCell className="capitalize">
                  <Badge variant="outline" className="font-normal">
                    {berth.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground font-mono text-xs">{berth.dimensions}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(berth.status) as any} className="capitalize shadow-none">
                    {berth.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {berth.boat ? (
                    <Link href="#" className="font-medium text-primary hover:underline flex items-center gap-2">
                      <Anchor className="h-3 w-3" />
                      {berth.boat.name}
                    </Link>
                  ) : (
                    <span className="text-muted-foreground text-xs italic">-</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/5">
                    Manage
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
