"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Fuel, AlertTriangle } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const fuelData = [
  { month: "Jan", liters: 8500 },
  { month: "Feb", liters: 9200 },
  { month: "Mar", liters: 11000 },
  { month: "Apr", liters: 13500 },
  { month: "May", liters: 16000 },
  { month: "Jun", liters: 18500 },
]

const stations = [
  { id: "FUEL-A", name: "Station A - Main Dock", capacity: 50000, current: 42000, status: "operational" },
  { id: "FUEL-B", name: "Station B - North Pier", capacity: 30000, current: 8500, status: "low" },
  { id: "FUEL-C", name: "Station C - South Marina", capacity: 40000, current: 5000, status: "critical" },
]

export default function FuelPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Fuel Station</h2>
          <p className="text-muted-foreground">Monitor fuel inventory and dispensing</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Total Capacity</p>
          <p className="text-3xl font-bold text-primary dark:text-blue-400">120K L</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 dark:hover:border-blue-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Current Stock</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">55.5K L</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 dark:hover:border-emerald-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">This Month</p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">18.5K L</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-amber-500/20 dark:hover:border-amber-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Revenue</p>
          <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">$28.4K</p>
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-2xl border border-orange-200 dark:border-orange-900/30 bg-orange-50/50 dark:bg-orange-950/20 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-500" />
          <h3 className="font-semibold text-orange-900 dark:text-orange-400">Fuel Alerts</h3>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-orange-800 dark:text-orange-300">• Station C critical - only 12% remaining</p>
          <p className="text-orange-800 dark:text-orange-300">• Station B low - refill recommended</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Fuel Stations */}
        <div className="rounded-xl border-none shadow-soft bg-white dark:bg-slate-900 overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h3 className="text-lg font-semibold text-primary">Fuel Stations</h3>
            <p className="text-sm text-muted-foreground">Current fuel levels across all stations</p>
          </div>
          <div className="p-6 space-y-4">
            {stations.map((station) => {
              const percentage = (station.current / station.capacity) * 100
              return (
                <div key={station.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Fuel className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{station.name}</span>
                    </div>
                    <Badge
                      variant={
                        station.status === "operational"
                          ? "success"
                          : station.status === "low"
                            ? "warning"
                            : "destructive"
                      }
                      className="shadow-none"
                    >
                      {percentage.toFixed(0)}%
                    </Badge>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full ${percentage > 50 ? "bg-emerald-500" : percentage > 20 ? "bg-amber-500" : "bg-rose-500"
                        }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {station.current.toLocaleString()}L / {station.capacity.toLocaleString()}L
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Monthly Consumption */}
        <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h3 className="text-lg font-semibold text-primary">Monthly Consumption</h3>
            <p className="text-sm text-muted-foreground">Fuel dispensed per month</p>
          </div>
          <div className="p-6">
            <ChartContainer
              config={{
                liters: {
                  label: "Liters",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fuelData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="liters" fill="var(--color-liters)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
