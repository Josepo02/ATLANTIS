import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, Plus, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { AddAccessPointDialog } from "@/components/dialogs/add-access-point-dialog"

const accessLogs = [
  {
    id: 1,
    member: "John Doe",
    gate: "Main Gate",
    time: "08:45 AM",
    date: "2024-01-25",
    status: "granted",
  },
  {
    id: 2,
    member: "Sarah Smith",
    gate: "North Entrance",
    time: "09:12 AM",
    date: "2024-01-25",
    status: "granted",
  },
  {
    id: 3,
    member: "Unknown",
    gate: "Service Gate",
    time: "10:30 AM",
    date: "2024-01-25",
    status: "denied",
  },
  {
    id: 4,
    member: "Mike Johnson",
    gate: "Marina Dock",
    time: "11:05 AM",
    date: "2024-01-25",
    status: "granted",
  },
  {
    id: 5,
    member: "System Override",
    gate: "Emergency Exit",
    time: "02:15 PM",
    date: "2024-01-25",
    status: "emergency",
  },
]

const gates = [
  { id: 1, name: "Main Gate", status: "active", todayAccess: 142 },
  { id: 2, name: "North Entrance", status: "active", todayAccess: 87 },
  { id: 3, name: "Service Gate", status: "maintenance", todayAccess: 12 },
  { id: 4, name: "Marina Dock", status: "active", todayAccess: 95 },
]

export default function AccessPage() {
  const totalAccess = gates.reduce((sum, g) => sum + g.todayAccess, 0)
  const deniedCount = accessLogs.filter((log) => log.status === "denied").length
  const activeGates = gates.filter((g) => g.status === "active").length

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Access Control</h2>
          <p className="text-muted-foreground">Monitor and manage facility access</p>
        </div>
        <AddAccessPointDialog
          trigger={
            <Button className="rounded-full shadow-lg shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" />
              Add Access Point
            </Button>
          }
        />
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Shield className="h-3 w-3" />
            Total Access Today
          </p>
          <p className="text-3xl font-bold text-primary">{totalAccess}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <CheckCircle className="h-3 w-3" />
            Active Gates
          </p>
          <p className="text-3xl font-bold text-emerald-600">{activeGates}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-rose-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <AlertTriangle className="h-3 w-3" />
            Access Denied
          </p>
          <p className="text-3xl font-bold text-rose-600">{deniedCount}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Clock className="h-3 w-3" />
            Last Activity
          </p>
          <p className="text-xl font-bold text-blue-600">2 min ago</p>
        </div>
      </div>

      {/* Access Points */}
      <Card>
        <CardHeader>
          <CardTitle>Access Points</CardTitle>
          <CardDescription>Status and activity of all gates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {gates.map((gate) => (
              <div key={gate.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{gate.name}</p>
                    <p className="text-sm text-muted-foreground">{gate.todayAccess} accesses today</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge
                    variant={
                      gate.status === "active" ? "default" : gate.status === "maintenance" ? "secondary" : "outline"
                    }
                  >
                    {gate.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Access Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Access Logs</CardTitle>
          <CardDescription>Real-time access activity monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Gate</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accessLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-medium">{log.member}</TableCell>
                  <TableCell>{log.gate}</TableCell>
                  <TableCell>{log.date}</TableCell>
                  <TableCell>{log.time}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        log.status === "granted" ? "default" : log.status === "denied" ? "destructive" : "secondary"
                      }
                    >
                      {log.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
