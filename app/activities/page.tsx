import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Plus, Users, MapPin, Clock } from "lucide-react"
import { CreateEventDialog } from "@/components/dialogs/create-event-dialog"

const events = [
  {
    id: 1,
    title: "Summer Regatta 2024",
    date: "2024-07-15",
    time: "09:00 AM",
    location: "Main Marina",
    attendees: 45,
    status: "upcoming",
    category: "Competition",
  },
  {
    id: 2,
    title: "Safety Training Workshop",
    date: "2024-02-10",
    time: "02:00 PM",
    location: "Clubhouse",
    attendees: 28,
    status: "upcoming",
    category: "Training",
  },
  {
    id: 3,
    title: "Monthly Members Meetup",
    date: "2024-02-01",
    time: "06:00 PM",
    location: "Restaurant Deck",
    attendees: 67,
    status: "completed",
    category: "Social",
  },
  {
    id: 4,
    title: "Boat Maintenance Clinic",
    date: "2024-03-05",
    time: "10:00 AM",
    location: "Workshop Area",
    attendees: 15,
    status: "upcoming",
    category: "Education",
  },
]

export default function ActivitiesPage() {
  const upcomingCount = events.filter((e) => e.status === "upcoming").length
  const totalAttendees = events.reduce((sum, e) => sum + e.attendees, 0)

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Activities & Events</h2>
          <p className="text-muted-foreground">Manage club events and activities</p>
        </div>
        <CreateEventDialog
          trigger={
            <Button className="shadow-lg shadow-primary/20 rounded-full">
              <Plus className="mr-2 h-4 w-4" />
              Create Event
            </Button>
          }
        />
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            Upcoming Events
          </p>
          <p className="text-3xl font-bold text-primary">{upcomingCount}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Users className="h-3 w-3" />
            Total Participants
          </p>
          <p className="text-3xl font-bold text-emerald-600">{totalAttendees}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            This Month
          </p>
          <p className="text-3xl font-bold text-blue-600">7</p>
        </div>
      </div>

      {/* Events List */}
      <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h3 className="text-lg font-semibold text-primary">All Events</h3>
          <p className="text-sm text-muted-foreground">Scheduled activities and gatherings</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-4 rounded-xl border border-border/50 p-5 sm:flex-row sm:items-center sm:justify-between hover:border-primary/20 hover:shadow-sm transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-foreground">{event.title}</h3>
                    <Badge variant="outline" className="font-normal">{event.category}</Badge>
                    <Badge variant={event.status === "upcoming" ? "info" : "neutral"} className="shadow-none">{event.status}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {event.attendees} attendees
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-xl hover:border-primary hover:bg-primary/5 hover:text-primary">
                    View Details
                  </Button>
                  <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/5">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
