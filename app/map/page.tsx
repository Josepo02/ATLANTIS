"use client"

import { useState } from "react"
import { MarinaMap } from "@/components/map/marina-map"
import { MapSidebar } from "@/components/map/map-sidebar"
import { BerthDetailsDialog } from "@/components/map/berth-details-dialog"
import type { Berth } from "@/lib/map-data"

export default function MapPage() {
  const [selectedBerth, setSelectedBerth] = useState<Berth | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  const handleBerthClick = (berth: Berth) => {
    setSelectedBerth(berth)
    setDetailsOpen(true)
  }

  return (
    <div className="flex flex-1 h-[calc(100vh-6rem)] overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl relative isolate">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-slate-50/50 -z-10" />

      <div className="flex-1 relative">
        <MarinaMap onBerthClick={handleBerthClick} />
      </div>

      {/* Sidebar with glass effect */}
      <div className="h-full border-l border-white/30 bg-white/60 backdrop-blur-md shadow-xl z-10">
        <MapSidebar />
      </div>

      <BerthDetailsDialog berth={selectedBerth} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </div>
  )
}
