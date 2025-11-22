"use client"

import { useState } from "react"
import { MOCK_BERTHS, type Berth } from "@/lib/map-data"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ZoomIn, ZoomOut, Maximize, Compass, Anchor } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MarinaMapProps {
  onBerthClick: (berth: Berth) => void
}

const STATUS_COLORS = {
  occupied: "#3b82f6", // blue-500
  available: "#10b981", // green-500
  transit: "#f97316", // orange-500
  maintenance: "#ef4444", // red-500
  reserved: "#eab308", // yellow-500
}

export function MarinaMap({ onBerthClick }: MarinaMapProps) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })

  const handleZoomIn = () => setZoom((z) => Math.min(z * 1.2, 3))
  const handleZoomOut = () => setZoom((z) => Math.max(z / 1.2, 0.5))

  return (
    <div className="relative h-full w-full bg-[#f0f9ff] overflow-hidden cursor-grab active:cursor-grabbing group">
      {/* Decorative Water Texture */}
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

      {/* Compass Rose */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none opacity-50">
        <Compass className="h-16 w-16 text-slate-400" strokeWidth={1} />
      </div>

      {/* Controls - Floating Glass Pill */}
      <div className="absolute bottom-6 right-6 z-10 flex gap-2 bg-white/80 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-white/50">
        <Button variant="ghost" size="icon" onClick={handleZoomOut} className="h-8 w-8 rounded-full hover:bg-white/50">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <div className="w-[1px] bg-border/50 my-1" />
        <Button variant="ghost" size="icon" onClick={handleZoomIn} className="h-8 w-8 rounded-full hover:bg-white/50">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <div className="w-[1px] bg-border/50 my-1" />
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white/50">
          <Maximize className="h-4 w-4" />
        </Button>
      </div>

      {/* Map Container */}
      <div
        className="h-full w-full flex items-center justify-center transition-transform duration-300 cubic-bezier(0.4, 0, 0.2, 1)"
        style={{
          transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
        }}
      >
        <svg width="1000" height="800" viewBox="0 0 1000 800" className="drop-shadow-2xl">
          {/* Stylized Water Background in SVG (Gradient) */}
          <defs>
            <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#f0f9ff", stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: "#e0f2fe", stopOpacity: 1 }} />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
              <feOffset dx="2" dy="4" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect x="0" y="0" width="1000" height="800" fill="url(#waterGradient)" />

          {/* Land / Pier Structure - More stylized */}
          <g filter="url(#shadow)">
            <path d="M 20 50 h 100 v 700 h -100 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 120 130 h 800 v 30 h -800 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 120 330 h 700 v 30 h -700 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 120 580 h 500 v 40 h -500 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

            {/* Wood Plank Patterns on Piers */}
            <line x1="120" y1="145" x2="920" y2="145" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="10 5" />
            <line x1="120" y1="345" x2="820" y2="345" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="10 5" />
          </g>

          {/* Berths */}
          <TooltipProvider>
            {MOCK_BERTHS.map((berth) => (
              <Tooltip key={berth.id}>
                <TooltipTrigger asChild>
                  <g
                    transform={`translate(${berth.x}, ${berth.y}) rotate(${berth.rotation})`}
                    onClick={() => onBerthClick(berth)}
                    className="cursor-pointer transition-all duration-200 hover:scale-105"
                  >
                    {/* Berth Water Area (Semi-transparent) */}
                    <rect
                      x="-2"
                      y="-2"
                      width={(berth.type === "superyacht" ? 60 : berth.type === "large" ? 40 : 30) + 4}
                      height={(berth.type === "superyacht" ? 16 : 12) + 4}
                      fill="white"
                      fillOpacity="0.3"
                      rx="4"
                    />

                    {/* Status Indicator Line */}
                    <rect
                      x="0"
                      y="0"
                      width={4}
                      height={berth.type === "superyacht" ? 16 : 12}
                      fill={STATUS_COLORS[berth.status]}
                      rx="1"
                    />

                    {/* Boat Shape (if occupied) */}
                    {berth.boat ? (
                      <g>
                        <path
                          d={`M 6,${(berth.type === "superyacht" ? 16 : 12) / 2} 
                             L ${berth.type === "superyacht" ? 55 : berth.type === "large" ? 35 : 25},2 
                             Q ${berth.type === "superyacht" ? 60 : berth.type === "large" ? 40 : 30},${(berth.type === "superyacht" ? 16 : 12) / 2} ${berth.type === "superyacht" ? 55 : berth.type === "large" ? 35 : 25},${berth.type === "superyacht" ? 14 : 10} 
                             Z`}
                          fill="white"
                          stroke="#e2e8f0"
                          strokeWidth="0.5"
                          filter="url(#shadow)"
                        />
                        {/* Deck detail */}
                        <path
                          d={`M 15,${(berth.type === "superyacht" ? 16 : 12) / 2} h 10`}
                          stroke="#cbd5e1"
                          strokeWidth="1"
                        />
                      </g>
                    ) : (
                      // Empty Berth Markers
                      <rect
                        x="4"
                        y="0"
                        width={(berth.type === "superyacht" ? 60 : berth.type === "large" ? 40 : 30) - 4}
                        height={berth.type === "superyacht" ? 16 : 12}
                        fill="transparent"
                        stroke="#cbd5e1"
                        strokeWidth="0.5"
                        strokeDasharray="2 2"
                        rx="2"
                      />
                    )}

                    {/* Berth Number */}
                    <text
                      x={berth.type === "superyacht" ? 30 : 15}
                      y="-4"
                      fontSize="6"
                      fontWeight="bold"
                      fill="#64748b"
                      textAnchor="middle"
                      transform={`rotate(${berth.rotation === 180 ? 180 : 0} ${berth.type === "superyacht" ? 30 : 15} ${(berth.type === "superyacht" ? 16 : 12) / 2})`}
                      className="select-none"
                    >
                      {berth.number}
                    </text>
                  </g>
                </TooltipTrigger>
                <TooltipContent className="bg-white/90 backdrop-blur border-white/50 shadow-xl rounded-xl p-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-bold text-primary text-sm">{berth.number}</span>
                      <span className="text-[10px] uppercase tracking-wider font-medium px-1.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                        {berth.type}
                      </span>
                    </div>
                    <div className="h-[1px] bg-border/50 w-full my-0.5" />
                    <div className="flex items-center gap-2 text-xs capitalize">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[berth.status] }} />
                      <span className="text-muted-foreground">{berth.status}</span>
                    </div>
                    {berth.boat && (
                      <div className="flex items-center gap-2 mt-1 bg-blue-50 p-1.5 rounded-lg">
                        <Anchor className="h-3 w-3 text-blue-500" />
                        <span className="text-xs font-semibold text-blue-700">{berth.boat.name}</span>
                      </div>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </svg>
      </div>
    </div>
  )
}
