import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Receipt, Plus, Search, Download, DollarSign, Clock, CheckCircle } from "lucide-react"

const invoices = [
  {
    id: "INV-2024-001",
    member: "John Doe",
    date: "2024-01-15",
    amount: 1250.0,
    status: "paid",
    items: "Berth Rental + Fuel",
  },
  {
    id: "INV-2024-002",
    member: "Sarah Smith",
    date: "2024-01-18",
    amount: 450.0,
    status: "overdue",
    items: "Berth Rental",
  },
  {
    id: "INV-2024-003",
    member: "Mike Johnson",
    date: "2024-01-20",
    amount: 2100.0,
    status: "pending",
    items: "Annual Membership + Berth",
  },
  {
    id: "INV-2024-004",
    member: "Emily Davis",
    date: "2024-01-22",
    amount: 800.0,
    status: "paid",
    items: "Fuel + Maintenance",
  },
  {
    id: "INV-2024-005",
    member: "Robert Williams",
    date: "2024-01-25",
    amount: 3500.0,
    status: "pending",
    items: "Superyacht Berth",
  },
]

export default function BillingPage() {
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const pendingAmount = invoices
    .filter((inv) => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0)
  const paidCount = invoices.filter((inv) => inv.status === "paid").length
  const overdueCount = invoices.filter((inv) => inv.status === "overdue").length

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Billing & Invoices</h2>
          <p className="text-muted-foreground">Manage invoices and payments</p>
        </div>
        <Button className="shadow-lg shadow-primary/20 rounded-full">
          <Plus className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <DollarSign className="h-3 w-3" />
            Total Revenue
          </p>
          <p className="text-3xl font-bold text-primary">${totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-amber-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Clock className="h-3 w-3" />
            Pending
          </p>
          <p className="text-3xl font-bold text-amber-600">${pendingAmount.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <CheckCircle className="h-3 w-3" />
            Paid Invoices
          </p>
          <p className="text-3xl font-bold text-emerald-600">{paidCount}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-transparent hover:border-rose-500/20 transition-all">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Receipt className="h-3 w-3" />
            Overdue
          </p>
          <p className="text-3xl font-bold text-rose-600">{overdueCount}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search invoices by ID, member, or amount..."
          className="pl-10 bg-white shadow-sm border-transparent focus:bg-white transition-all rounded-xl h-11"
        />
      </div>

      {/* Invoices Table */}
      <div className="rounded-xl border-none shadow-soft bg-white overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h3 className="text-lg font-semibold text-primary">Recent Invoices</h3>
          <p className="text-sm text-muted-foreground">Track and manage all billing transactions</p>
        </div>
        <div className="p-6 pt-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="pl-6">Invoice ID</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id} className="group">
                  <TableCell className="font-medium font-mono text-primary pl-6">{invoice.id}</TableCell>
                  <TableCell className="font-medium">{invoice.member}</TableCell>
                  <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{invoice.items}</TableCell>
                  <TableCell className="font-bold text-foreground">${invoice.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        invoice.status === "paid"
                          ? "success"
                          : invoice.status === "pending"
                            ? "warning"
                            : "destructive"
                      }
                      className="shadow-none"
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/5">
                        View
                      </Button>
                      <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/5">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
