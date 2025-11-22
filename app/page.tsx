import { MetricCard } from "@/components/dashboard/metric-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { DASHBOARD_METRICS } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Plus, MapIcon, FileText, Search, Bell } from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { AddMemberDialog } from "@/components/dialogs/add-member-dialog"
import { NewInvoiceDialog } from "@/components/dialogs/new-invoice-dialog"

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 animate-in fade-in duration-500">
      {/* Custom Header for Dashboard */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/40 p-6 rounded-3xl border border-white/50 shadow-sm backdrop-blur-md">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-primary">Good Morning, Admin</h2>
          <p className="text-muted-foreground mt-1">Here's what's happening at Atlantis Nautical Club today.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden md:block mr-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search members, boats..."
              className="pl-9 w-[250px] bg-white/60 border-white/50 focus:bg-white transition-all rounded-full"
            />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-white/50 bg-white/60 hover:bg-white relative"
          >
            <Bell className="h-4 w-4 text-foreground" />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </Button>

          <div className="h-8 w-[1px] bg-border mx-1 hidden md:block"></div>

          <Button className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
            <Plus className="mr-2 h-4 w-4" />
            New Action
          </Button>
        </div>
      </div>

      {/* Quick Access Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Button
          variant="outline"
          asChild
          className="rounded-xl border-dashed border-2 h-auto py-4 px-4 flex items-center gap-3 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all bg-white/50 dark:bg-slate-900/50"
        >
          <Link href="/map">
            <MapIcon className="h-5 w-5" />
            <span className="font-semibold">Marina Map</span>
          </Link>
        </Button>
        <NewInvoiceDialog
          trigger={
            <Button
              variant="outline"
              className="rounded-xl border-dashed border-2 h-auto py-4 px-4 flex items-center gap-3 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all bg-white/50 dark:bg-slate-900/50"
            >
              <FileText className="h-5 w-5" />
              <span className="font-semibold">New Invoice</span>
            </Button>
          }
        />
        <AddMemberDialog
          trigger={
            <Button
              variant="outline"
              className="rounded-xl border-dashed border-2 h-auto py-4 px-4 flex items-center gap-3 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all bg-white/50 dark:bg-slate-900/50"
            >
              <Plus className="h-5 w-5" />
              <span className="font-semibold">Add Member</span>
            </Button>
          }
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {DASHBOARD_METRICS.map((metric, i) => (
          <div
            key={metric.title}
            className="animate-in slide-in-from-bottom-4 fade-in duration-500"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <MetricCard {...metric} />
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7 h-full">
        <div className="lg:col-span-4 animate-in slide-in-from-left-4 fade-in duration-700 delay-300">
          <RevenueChart />
        </div>
        <div className="lg:col-span-3 animate-in slide-in-from-right-4 fade-in duration-700 delay-300">
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
