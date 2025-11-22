import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MoreHorizontal, Filter, Download, UserPlus, Shield } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MOCK_MEMBERS } from "@/lib/members-data"

const STATUS_STYLES = {
  Active: "success",
  Inactive: "neutral",
  Pending: "warning",
  Suspended: "destructive",
} as const

export default function MembersPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Members Directory</h2>
          <p className="text-muted-foreground">Manage your club members and their status</p>
        </div>
        <Button className="shadow-lg shadow-primary/20 rounded-full">
          <UserPlus className="mr-2 h-4 w-4" />
          Add New Member
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search members by name, email, or ID..."
            className="pl-10 bg-white shadow-sm border-transparent focus:bg-white transition-all rounded-xl h-11"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none rounded-xl border-dashed bg-white/50">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none rounded-xl border-dashed bg-white/50">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="w-[300px] pl-6">Member Profile</TableHead>
              <TableHead>Membership ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Vessels</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_MEMBERS.map((member) => (
              <TableRow key={member.id} className="group">
                <TableCell className="pl-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border-2 border-white shadow-sm group-hover:scale-105 transition-transform">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary/5 text-primary font-medium">
                        {member.firstName[0]}
                        {member.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Link
                        href={`/members/${member.id}`}
                        className="font-semibold text-foreground hover:text-primary transition-colors"
                      >
                        {member.firstName} {member.lastName}
                      </Link>
                      <div className="text-xs text-muted-foreground">{member.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-mono text-xs bg-secondary/50 px-2 py-1 rounded-md text-muted-foreground font-medium">
                    {member.id}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-3 w-3 text-primary/40" />
                    <span className="text-sm font-medium">{member.type}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={STATUS_STYLES[member.status as keyof typeof STATUS_STYLES]} className="shadow-none">
                    {member.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {member.boats > 0 ? (
                    <span className="font-medium text-foreground">
                      {member.boats} Vessel{member.boats !== 1 ? "s" : ""}
                    </span>
                  ) : (
                    <span className="text-muted-foreground text-xs italic">None registered</span>
                  )}
                </TableCell>
                <TableCell
                  className={`text-right font-bold ${member.balance < 0 ? "text-rose-600" : "text-foreground"}`}
                >
                  ${Math.abs(member.balance).toFixed(2)}{" "}
                  {member.balance < 0 && (
                    <span className="text-[10px] ml-1 bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded-full">DUE</span>
                  )}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-secondary">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="rounded-xl shadow-lg border-none">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href={`/members/${member.id}`}>View Details</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Edit Member</DropdownMenuItem>
                      <DropdownMenuItem>Create Invoice</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-rose-600 focus:text-rose-600 focus:bg-rose-50">
                        Deactivate
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
