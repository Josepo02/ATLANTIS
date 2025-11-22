import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Euro, Calendar } from "lucide-react"

const invoices = [
    {
        id: "INV-2024-001",
        date: "2024-01-15",
        concept: "Cuota mensual + Amarre",
        amount: 450.0,
        status: "paid",
    },
    {
        id: "INV-2023-048",
        date: "2023-12-15",
        concept: "Cuota mensual + Electricidad",
        amount: 485.0,
        status: "paid",
    },
    {
        id: "INV-2023-037",
        date: "2023-11-15",
        concept: "Cuota mensual",
        amount: 420.0,
        status: "paid",
    },
    {
        id: "INV-2024-002",
        date: "2024-02-01",
        concept: "Inscripción Regata Verano",
        amount: 25.0,
        status: "pending",
    },
]

export default function PortalInvoicesPage() {
    const totalSpent = invoices.filter(i => i.status === "paid").reduce((sum, inv) => sum + inv.amount, 0)
    const pending = invoices.filter(i => i.status === "pending").reduce((sum, inv) => sum + inv.amount, 0)

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
                    <h1 className="text-3xl font-bold tracking-tight text-primary mb-2">Mis Facturas</h1>
                    <p className="text-muted-foreground">Historial de pagos y facturas pendientes</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card className="border-none shadow-soft">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <Euro className="h-8 w-8 text-emerald-500" />
                            </div>
                            <p className="text-3xl font-bold text-emerald-600">€{totalSpent.toFixed(2)}</p>
                            <p className="text-sm font-medium text-muted-foreground">Total Pagado (2024)</p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <Calendar className="h-8 w-8 text-amber-500" />
                            </div>
                            <p className="text-3xl font-bold text-amber-600">€{pending.toFixed(2)}</p>
                            <p className="text-sm font-medium text-muted-foreground">Pendiente de Pago</p>
                        </CardContent>
                    </Card>
                </div>

                <Card className="border-none shadow-soft">
                    <CardHeader>
                        <CardTitle>Historial de Facturas</CardTitle>
                        <CardDescription>Todas tus transacciones y pagos</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-xl border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-muted/30">
                                        <TableHead>Nº Factura</TableHead>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead>Concepto</TableHead>
                                        <TableHead>Importe</TableHead>
                                        <TableHead>Estado</TableHead>
                                        <TableHead className="text-right">Acciones</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {invoices.map((invoice) => (
                                        <TableRow key={invoice.id}>
                                            <TableCell className="font-mono text-sm font-medium">{invoice.id}</TableCell>
                                            <TableCell>{new Date(invoice.date).toLocaleDateString("es-ES")}</TableCell>
                                            <TableCell>{invoice.concept}</TableCell>
                                            <TableCell className="font-bold">€{invoice.amount.toFixed(2)}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={invoice.status === "paid" ? "success" : "warning"}
                                                    className="capitalize"
                                                >
                                                    {invoice.status === "paid" ? "Pagada" : "Pendiente"}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    {invoice.status === "pending" && (
                                                        <Button size="sm" className="rounded-xl">
                                                            Pagar Ahora
                                                        </Button>
                                                    )}
                                                    <Button size="sm" variant="outline" className="rounded-xl">
                                                        <Download className="h-3 w-3 mr-1" />
                                                        PDF
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
