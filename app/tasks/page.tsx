import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, CheckSquare, Clock, CheckCircle, AlertCircle } from "lucide-react"

const tasks = [
  {
    id: 1,
    title: "Inspect fire safety equipment",
    assignee: "Maintenance Team",
    priority: "high",
    dueDate: "2024-01-28",
    status: "pending",
    category: "Safety",
  },
  {
    id: 2,
    title: "Review new membership applications",
    assignee: "Admin Office",
    priority: "medium",
    dueDate: "2024-01-30",
    status: "in-progress",
    category: "Administration",
  },
  {
    id: 3,
    title: "Refill fuel at Station C",
    assignee: "Fuel Team",
    priority: "urgent",
    dueDate: "2024-01-26",
    status: "pending",
    category: "Operations",
  },
  {
    id: 4,
    title: "Clean pontoon A walkways",
    assignee: "Maintenance Team",
    priority: "low",
    dueDate: "2024-02-05",
    status: "completed",
    category: "Maintenance",
  },
  {
    id: 5,
    title: "Update access control system",
    assignee: "Security Team",
    priority: "high",
    dueDate: "2024-01-29",
    status: "in-progress",
    category: "Security",
  },
]

export default function TasksPage() {
  const pendingCount = tasks.filter((t) => t.status === "pending").length
  const inProgressCount = tasks.filter((t) => t.status === "in-progress").length
  const completedCount = tasks.filter((t) => t.status === "completed").length
  const urgentCount = tasks.filter((t) => t.priority === "urgent").length

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Tasks</h2>
          <p className="text-muted-foreground">Manage operational tasks and assignments</p>
        </div>
        <Button className="shadow-lg shadow-primary/20 rounded-full">
          <Plus className="mr-2 h-4 w-4" />
          Create Task
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-amber-500/20 dark:hover:border-amber-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Clock className="h-3 w-3" />
            Pending
          </p>
          <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{pendingCount}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 dark:hover:border-blue-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <CheckSquare className="h-3 w-3" />
            In Progress
          </p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{inProgressCount}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 dark:hover:border-emerald-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <CheckCircle className="h-3 w-3" />
            Completed
          </p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{completedCount}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-rose-500/20 dark:hover:border-rose-500/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <AlertCircle className="h-3 w-3" />
            Urgent
          </p>
          <p className="text-3xl font-bold text-rose-600 dark:text-rose-400">{urgentCount}</p>
        </div>
      </div>

      {/* Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle>All Tasks</CardTitle>
          <CardDescription>Track and manage operational tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-start gap-4 rounded-lg border p-4">
                <Checkbox className="mt-1" defaultChecked={task.status === "completed"} />
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-medium ${task.status === "completed" ? "text-muted-foreground line-through" : ""
                        }`}
                    >
                      {task.title}
                    </h3>
                    <Badge
                      variant={
                        task.priority === "urgent"
                          ? "destructive"
                          : task.priority === "high"
                            ? "default"
                            : task.priority === "medium"
                              ? "secondary"
                              : "outline"
                      }
                    >
                      {task.priority}
                    </Badge>
                    <Badge variant="outline">{task.category}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span>Assigned to: {task.assignee}</span>
                    <span>Due: {task.dueDate}</span>
                    <Badge
                      variant={
                        task.status === "completed"
                          ? "default"
                          : task.status === "in-progress"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {task.status}
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
