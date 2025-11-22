import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { RECENT_ACTIVITY } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowRight, Activity } from "lucide-react"

export function RecentActivity() {
  return (
    <Card className="col-span-3 border-none shadow-soft h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="h-4 w-4 text-primary" />
            Recent Activity
          </CardTitle>
          <CardDescription>Latest actions across the club</CardDescription>
        </div>
        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary">
          View All
          <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-6 relative before:absolute before:inset-y-2 before:left-[26px] before:w-[1px] before:bg-border/50 before:-z-10">
          {RECENT_ACTIVITY.map((activity, index) => (
            <div key={activity.id} className="flex items-start group">
              <div className="relative">
                <Avatar className="h-12 w-12 border-4 border-background shadow-sm group-hover:scale-105 transition-transform duration-300">
                  <AvatarImage src={activity.avatar || "/placeholder.svg"} alt="Avatar" />
                  <AvatarFallback className="bg-primary/5 text-primary font-semibold text-xs">OM</AvatarFallback>
                </Avatar>
                {index === 0 && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                )}
              </div>
              <div className="ml-4 space-y-1 flex-1 pt-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium leading-none text-foreground group-hover:text-primary transition-colors">
                    {activity.user}
                  </p>
                  <span className="text-[10px] text-muted-foreground font-medium px-2 py-0.5 bg-secondary rounded-full">
                    {activity.time}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {activity.action} <span className="font-medium text-foreground">{activity.target}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
