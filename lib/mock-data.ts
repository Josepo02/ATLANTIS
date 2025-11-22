import {
  Home,
  Map,
  Users,
  Anchor,
  Ship,
  Fuel,
  Receipt,
  MessageSquare,
  Calendar,
  CheckSquare,
  Shield,
  BarChart3,
  Settings,
  Target,
} from "lucide-react"

export const NAVIGATION_ITEMS = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Map", href: "/map", icon: Map },
  { name: "Members", href: "/members", icon: Users },
  { name: "Opportunities", href: "/opportunities", icon: Target },
  { name: "Boats", href: "/boats", icon: Ship },
  { name: "Berths", href: "/berths", icon: Anchor },
  { name: "Fuel Station", href: "/fuel", icon: Fuel },
  { name: "Billing", href: "/billing", icon: Receipt },
  { name: "Communication", href: "/communication", icon: MessageSquare },
  { name: "Activities", href: "/activities", icon: Calendar },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Access Control", href: "/access", icon: Shield },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
]

export const DASHBOARD_METRICS = [
  {
    title: "Total Members",
    value: "1,248",
    change: "+12%",
    trend: "up",
    icon: Users,
    description: "24 new this month",
  },
  {
    title: "Berth Occupancy",
    value: "86%",
    change: "+2%",
    trend: "up",
    icon: Anchor,
    description: "412/480 occupied",
  },
  {
    title: "Transit Vessels",
    value: "12",
    change: "-4",
    trend: "down",
    icon: Ship,
    description: "Expected today: 3",
  },
  {
    title: "Pending Payments",
    value: "$14.2k",
    change: "+2.5%",
    trend: "down", // Bad trend but up number usually means more debt? Context dependent. Let's say red means more debt.
    icon: Receipt,
    description: "15 invoices overdue",
  },
]

export const RECENT_ACTIVITY = [
  {
    id: 1,
    user: "John Doe",
    action: "checked in at",
    target: "Main Gate",
    time: "2 minutes ago",
    avatar: "/diverse-group-avatars.png",
  },
  {
    id: 2,
    user: "Sarah Smith",
    action: "paid invoice",
    target: "#INV-2024-001",
    time: "15 minutes ago",
    avatar: "/diverse-group-avatars.png",
  },
  {
    id: 3,
    user: "System",
    action: "alert: Fuel level low",
    target: "Station B",
    time: "1 hour ago",
    avatar: "/interconnected-system.png",
  },
  {
    id: 4,
    user: "Mike Johnson",
    action: "booked berth",
    target: "B-12",
    time: "2 hours ago",
    avatar: "/diverse-group-avatars.png",
  },
]

export const REVENUE_DATA = [
  { name: "Jan", total: 12500 },
  { name: "Feb", total: 15000 },
  { name: "Mar", total: 18000 },
  { name: "Apr", total: 22000 },
  { name: "May", total: 28000 },
  { name: "Jun", total: 35000 },
  { name: "Jul", total: 42000 },
  { name: "Aug", total: 45000 },
  { name: "Sep", total: 38000 },
  { name: "Oct", total: 30000 },
  { name: "Nov", total: 20000 },
  { name: "Dec", total: 18000 },
]
