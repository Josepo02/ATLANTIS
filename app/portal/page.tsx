import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Anchor, Smartphone, Calendar, CreditCard, Bell, Lock, ArrowRight, Check } from "lucide-react"

export default function PortalLandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
            {/* Hero Section */}
            <div className="container mx-auto px-4 py-20">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Badge className="mb-4 px-4 py-2 text-sm">Portal del Socio</Badge>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                        Tu Club Atlàntis en tu bolsillo
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        Accede a toda la información de tu membresía, reserva actividades y gestiona tus pagos desde cualquier lugar
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Button size="lg" asChild className="rounded-full shadow-lg shadow-primary/30 text-lg px-8">
                            <Link href="/portal/login">
                                Iniciar Sesión <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="rounded-full text-lg px-8">
                            Solicitar Acceso
                        </Button>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    <Card className="border-none shadow-soft hover:shadow-xl transition-all duration-300 group">
                        <CardContent className="p-8">
                            <div className="h-14 w-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Anchor className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Tus Embarcaciones</h3>
                            <p className="text-muted-foreground">
                                Consulta el estado de tus barcos, amarres asignados y documentación al instante
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft hover:shadow-xl transition-all duration-300 group">
                        <CardContent className="p-8">
                            <div className="h-14 w-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                <Calendar className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Reserva Actividades</h3>
                            <p className="text-muted-foreground">
                                Inscríbete a regatas, clases de yoga, gimnasio y eventos exclusivos para socios
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft hover:shadow-xl transition-all duration-300 group">
                        <CardContent className="p-8">
                            <div className="h-14 w-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                <CreditCard className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Gestión de Pagos</h3>
                            <p className="text-muted-foreground">
                                Revisa facturas, historial de pagos y realiza abonos de forma segura
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft hover:shadow-xl transition-all duration-300 group">
                        <CardContent className="p-8">
                            <div className="h-14 w-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                                <Bell className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Notificaciones</h3>
                            <p className="text-muted-foreground">
                                Recibe avisos sobre eventos, mantenimiento y actualizaciones del club
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft hover:shadow-xl transition-all duration-300 group">
                        <CardContent className="p-8">
                            <div className="h-14 w-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                                <Lock className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Acceso con QR</h3>
                            <p className="text-muted-foreground">
                                Usa tu código QR personal para entrar al club de forma rápida y segura
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-soft hover:shadow-xl transition-all duration-300 group">
                        <CardContent className="p-8">
                            <div className="h-14 w-14 rounded-2xl bg-cyan-100 text-cyan-600 flex items-center justify-center mb-4 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                                <Smartphone className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">100% Móvil</h3>
                            <p className="text-muted-foreground">
                                Diseñado para funcionar perfectamente en tu smartphone, tablet o PC
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* CTA Section */}
                <Card className="border-none shadow-2xl bg-gradient-to-br from-primary to-blue-600 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 rounded-full bg-white/10" />
                    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-64 w-64 rounded-full bg-white/10" />
                    <CardContent className="p-12 text-center relative z-10">
                        <h2 className="text-3xl font-bold mb-4">¿Listo para empezar?</h2>
                        <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
                            Únete a cientos de socios que ya disfrutan de la comodidad del portal digital
                        </p>
                        <Button size="lg" variant="secondary" asChild className="rounded-full text-lg px-8">
                            <Link href="/portal/login">
                                Acceder Ahora <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
