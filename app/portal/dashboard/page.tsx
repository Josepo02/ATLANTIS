import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Anchor, Bell, Calendar, Euro, QrCode, Ship, TrendingUp, Users } from "lucide-react"
import Link from "next/link"
import { MOCK_MEMBERS } from "@/lib/members-data"

export default function PortalDashboardPage() {
    // Simulamos que es el primer usuario
    const member = MOCK_MEMBERS[0]

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
                                <AvatarImage src={member.avatar} />
                                <AvatarFallback className="text-xl bg-primary/5 text-primary font-medium">
                                    {member.firstName[0]}{member.lastName[0]}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight text-primary">
                                    ¡Bienvenido, {member.firstName}!
                                </h1>
                                <p className="text-muted-foreground">Socio {member.type} · {member.id}</p>
                            </div>
                        </div>
                        <Badge variant="success" className="text-sm px-3 py-1">Activo</Badge>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card className="border-none shadow-soft">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <Ship className="h-8 w-8 text-blue-500" />
                                <Badge variant="outline">{member.boats}</Badge>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">Embarcaciones</p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <Euro className="h-8 w-8 text-emerald-500" />
                                <Badge variant="outline">€{member.yearlySpending}</Badge>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">Gasto Anual</p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <Calendar className="h-8 w-8 text-purple-500" />
                                <Badge variant="outline">{member.hoursAtClub}h</Badge>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">Horas en Club</p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <Bell className="h-8 w-8 text-amber-500" />
                                <Badge variant="outline">3</Badge>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">Notificaciones</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* QR Code */}
                    <Card className="border-none shadow-soft">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <QrCode className="h-5 w-5 text-primary" />
                                Tu Código de Acceso
                            </CardTitle>
                            <CardDescription>Usa este QR para entrar al club</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center">
                            <div className="h-48 w-48 rounded-2xl bg-white border-4 border-primary/20 flex items-center justify-center shadow-lg">
                                <QrCode className="h-32 w-32 text-primary" />
                            </div>
                            <p className="text-sm text-muted-foreground mt-4">ID: {member.id}</p>
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="border-none shadow-soft">
                        <CardHeader>
                            <CardTitle>Acciones Rápidas</CardTitle>
                            <CardDescription>Accede a las funciones más usadas</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Button asChild className="w-full justify-start h-12 rounded-xl" variant="outline">
                                <Link href="/portal/activities">
                                    <Calendar className="mr-3 h-5 w-5" />
                                    Reservar Actividad
                                </Link>
                            </Button>
                            <Button asChild className="w-full justify-start h-12 rounded-xl" variant="outline">
                                <Link href="/portal/invoices">
                                    <Euro className="mr-3 h-5 w-5" />
                                    Ver Facturas
                                </Link>
                            </Button>
                            <Button asChild className="w-full justify-start h-12 rounded-xl" variant="outline">
                                <Link href="/portal/profile">
                                    <Users className="mr-3 h-5 w-5" />
                                    Mi Perfil
                                </Link>
                            </Button>
                            <Button asChild className="w-full justify-start h-12 rounded-xl" variant="outline">
                                <Link href="/berths">
                                    <Anchor className="mr-3 h-5 w-5" />
                                    Ver Mapa de Amarres
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Interests */}
                <Card className="border-none shadow-soft">
                    <CardHeader>
                        <CardTitle>Tus Intereses</CardTitle>
                        <CardDescription>Actividades y servicios que te interesan</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {member.interests.map((interest) => (
                                <Badge key={interest} variant="secondary" className="px-4 py-2 text-sm capitalize">
                                    {interest}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Bottom CTA */}
                <Card className="border-none shadow-2xl bg-gradient-to-r from-primary to-blue-600 text-white">
                    <CardContent className="p-8 text-center">
                        <h3 className="text-2xl font-bold mb-2">¿Necesitas ayuda?</h3>
                        <p className="text-blue-100 mb-4">Nuestro equipo está disponible para asistirte</p>
                        <Button variant="secondary" className="rounded-full">
                            Contactar Soporte
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
