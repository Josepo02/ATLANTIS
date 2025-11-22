import { Suspense } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Ship, Plus, Search, Anchor, Ruler } from "lucide-react"
import { MOCK_BOATS } from "@/lib/boats-data"
import Image from "next/image"
import Link from "next/link"

export default function BoatsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Vessel Registry</h1>
          <p className="text-muted-foreground">Manage all registered boats and yachts</p>
        </div>
        <Button className="shadow-lg shadow-primary/20 rounded-full">
          <Plus className="mr-2 h-4 w-4" />
          Register Boat
        </Button>
      </div>

      {/* Stats Cards - Minimalist */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Total Fleet</p>
          <p className="text-3xl font-bold text-primary dark:text-blue-400">{MOCK_BOATS.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Active Vessels</p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            {MOCK_BOATS.filter((b) => b.status === "Active").length}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">In Maintenance</p>
          <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">
            {MOCK_BOATS.filter((b) => b.status === "Maintenance").length}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Avg Length</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            {(MOCK_BOATS.reduce((acc, b) => acc + b.length, 0) / MOCK_BOATS.length).toFixed(1)}m
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 bg-white/50 dark:bg-slate-900/50 p-2 rounded-2xl backdrop-blur-sm border border-white/60 dark:border-slate-700">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, registration, or owner..."
            className="pl-10 bg-white/80 dark:bg-slate-800/80 border-none shadow-none h-10 rounded-xl focus-visible:ring-1"
          />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-[180px] bg-white/80 dark:bg-slate-800/80 border-none h-10 rounded-xl shadow-sm">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
            <SelectItem value="storage">Storage</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-[180px] bg-white/80 border-none h-10 rounded-xl shadow-sm">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="sailing">Sailing Yacht</SelectItem>
            <SelectItem value="motor">Motor Yacht</SelectItem>
            <SelectItem value="superyacht">Superyacht</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Boats Grid */}
      <Suspense fallback={<div>Loading boats...</div>}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_BOATS.map((boat) => (
            <Link href={`/boats/${boat.id}`} key={boat.id}>
              <Card className="overflow-hidden border-none shadow-soft hover:shadow-xl transition-all duration-300 group h-full dark:bg-slate-900">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-60" />
                  <Image
                    src={boat.image || "/placeholder.svg"}
                    alt={boat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 z-20">
                    <Badge
                      variant={
                        boat.status === "Active" ? "success" : boat.status === "Maintenance" ? "warning" : "secondary"
                      }
                      className="shadow-lg backdrop-blur-md bg-white/90 border-none"
                    >
                      {boat.status}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-4 z-20 text-white">
                    <p className="font-mono text-xs opacity-90">{boat.registrationNumber}</p>
                    <h3 className="font-bold text-xl tracking-tight">{boat.name}</h3>
                  </div>
                </div>
                <CardContent className="p-5 pt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold flex items-center gap-1">
                        <Ship className="h-3 w-3" /> Type
                      </span>
                      <span className="font-medium truncate">{boat.type}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold flex items-center gap-1">
                        <Ruler className="h-3 w-3" /> Length
                      </span>
                      <span className="font-medium">{boat.length}m</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border/50 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {boat.owner.charAt(0)}
                      </div>
                      <span className="text-muted-foreground truncate max-w-[100px]">{boat.owner}</span>
                    </div>
                    <Badge variant="outline" className="font-mono text-xs bg-secondary/30 border-none">
                      <Anchor className="h-3 w-3 mr-1 opacity-50" />
                      {boat.currentBerth || "N/A"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Suspense>
    </div>
  )
}
