"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Download, TrendingUp, DollarSign, Users, Anchor } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const revenueData = [
  { month: "Jan", revenue: 45000, expenses: 32000 },
  { month: "Feb", revenue: 52000, expenses: 35000 },
  { month: "Mar", revenue: 61000, expenses: 38000 },
  { month: "Apr", revenue: 58000, expenses: 36000 },
  { month: "May", revenue: 67000, expenses: 40000 },
  { month: "Jun", revenue: 75000, expenses: 42000 },
]

const occupancyData = [
  { month: "Jan", rate: 78 },
  { month: "Feb", rate: 82 },
  { month: "Mar", rate: 85 },
  { month: "Apr", rate: 88 },
  { month: "May", rate: 92 },
  { month: "Jun", rate: 95 },
]

export default function ReportsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Reports & Analytics</h2>
          <p className="text-muted-foreground">View performance metrics and insights</p>
        </div>
        <Button className="shadow-lg shadow-primary/20 rounded-full">
          <Download className="mr-2 h-4 w-4" />
          Export Reports
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <DollarSign className="h-3 w-3" />
            Total Revenue (YTD)
          </p>
          <p className="text-3xl font-bold text-primary">$358K</p>
          <p className="text-xs text-emerald-600 mt-1">+15.2% from last year</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Users className="h-3 w-3" />
            Active Members
          </p>
          <p className="text-3xl font-bold text-emerald-600">1,248</p>
          <p className="text-xs text-emerald-600 mt-1">+8.5% growth</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Anchor className="h-3 w-3" />
            Occupancy Rate
          </p>
          <p className="text-3xl font-bold text-blue-600">95%</p>
          <p className="text-xs text-emerald-600 mt-1">+7% increase</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-amber-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <TrendingUp className="h-3 w-3" />
            Net Profit
          </p>
          <p className="text-3xl font-bold text-amber-600">$135K</p>
          <p className="text-xs text-emerald-600 mt-1">+22% margin</p>
        </div>
      </div>

      <Tabs defaultValue="revenue" className="space-y-4">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Expenses</CardTitle>
              <CardDescription>Monthly financial performance</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  revenue: {
                    label: "Revenue",
                    color: "hsl(var(--chart-1))",
                  },
                  expenses: {
                    label: "Expenses",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="occupancy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Berth Occupancy Rate</CardTitle>
              <CardDescription>Monthly occupancy trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  rate: {
                    label: "Occupancy %",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={occupancyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="rate" stroke="var(--color-rate)" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Member Growth</CardTitle>
              <CardDescription>Membership trends and analytics</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-12">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-2">Member growth chart coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
