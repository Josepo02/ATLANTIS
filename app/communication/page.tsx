import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Send, Bell, Users, Plus } from "lucide-react"

const announcements = [
  {
    id: 1,
    title: "Marina Maintenance Scheduled",
    date: "2024-01-20",
    category: "Maintenance",
    excerpt: "Pontoon A will undergo routine maintenance this weekend...",
  },
  {
    id: 2,
    title: "New Security Measures",
    date: "2024-01-15",
    category: "Security",
    excerpt: "We're implementing enhanced access control starting next month...",
  },
  {
    id: 3,
    title: "Summer Events Calendar",
    date: "2024-01-10",
    category: "Events",
    excerpt: "Check out our upcoming sailing competitions and social gatherings...",
  },
]

const messages = [
  {
    id: 1,
    from: "John Doe",
    subject: "Berth Change Request",
    preview: "Hi, I'd like to request a berth change for my boat...",
    date: "2 hours ago",
    unread: true,
  },
  {
    id: 2,
    from: "Sarah Smith",
    subject: "Invoice Question",
    preview: "Could you clarify the fuel charges on my recent invoice?",
    date: "5 hours ago",
    unread: true,
  },
  {
    id: 3,
    from: "Mike Johnson",
    subject: "Re: Summer Event",
    preview: "Thanks for the information! I'll definitely attend...",
    date: "Yesterday",
    unread: false,
  },
]

export default function CommunicationPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Communication</h2>
          <p className="text-muted-foreground">Connect with members and send announcements</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <MessageSquare className="h-3 w-3" />
            Unread Messages
          </p>
          <p className="text-3xl font-bold text-primary">12</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Bell className="h-3 w-3" />
            Active Announcements
          </p>
          <p className="text-3xl font-bold text-blue-600">5</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Users className="h-3 w-3" />
            Total Recipients
          </p>
          <p className="text-3xl font-bold text-emerald-600">1,248</p>
        </div>
      </div>

      <Tabs defaultValue="messages" className="space-y-4">
        <TabsList className="bg-white shadow-sm rounded-xl">
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="compose">Compose</TabsTrigger>
        </TabsList>

        <TabsContent value="messages" className="space-y-4">
          <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
            <div className="p-6 border-b border-border/50">
              <h3 className="text-lg font-semibold text-primary">Inbox</h3>
              <p className="text-sm text-muted-foreground">Messages from members</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start gap-4 rounded-xl border border-border/50 p-5 hover:border-primary/20 hover:shadow-sm transition-all ${message.unread ? "bg-accent/20" : ""}`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{message.from}</p>
                        <span className="text-xs text-muted-foreground">{message.date}</span>
                      </div>
                      <p className="text-sm font-medium">{message.subject}</p>
                      <p className="text-sm text-muted-foreground">{message.preview}</p>
                    </div>
                    {message.unread && <Badge variant="info" className="shadow-none">New</Badge>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="announcements" className="space-y-4">
          <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-primary">Announcements</h3>
                <p className="text-sm text-muted-foreground">Public announcements to all members</p>
              </div>
              <Button className="shadow-lg shadow-primary/20 rounded-full">
                <Plus className="mr-2 h-4 w-4" />
                New Announcement
              </Button>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="rounded-xl border border-border/50 p-5 hover:border-primary/20 hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{announcement.title}</h3>
                          <Badge variant="outline" className="font-normal">{announcement.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{announcement.excerpt}</p>
                        <p className="text-xs text-muted-foreground">{announcement.date}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/5">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="compose" className="space-y-4">
          <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
            <div className="p-6 border-b border-border/50">
              <h3 className="text-lg font-semibold text-primary">Compose Message</h3>
              <p className="text-sm text-muted-foreground">Send message or announcement to members</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipients">Recipients</Label>
                <Input id="recipients" placeholder="All members, specific member, or group..." className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Message subject..." className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Type your message here..." rows={8} className="resize-none rounded-xl" />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 shadow-lg shadow-primary/20 rounded-full">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
                <Button variant="outline" className="rounded-full">Save Draft</Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
