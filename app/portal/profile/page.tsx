import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin, User, Calendar, CreditCard, Anchor } from "lucide-react"
import { MOCK_MEMBERS } from "@/lib/members-data"

export default function PortalProfilePage() {
    const member = MOCK_MEMBERS[0]

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
                    <h1 className="text-3xl font-bold tracking-tight text-primary mb-2">Mi Perfil</h1>
                    <p className="text-muted-foreground">Información personal y configuración de cuenta</p>
                </div>

                <Card className="border-none shadow-soft">
                    <CardHeader>
                        <CardTitle>Información Personal</CardTitle>
                        <CardDescription>Tus datos de socio</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <User className="h-4 w-4" />
                                    Nombre Completo
                                </div>
                                <p className="font-medium text-lg">{member.firstName} {member.lastName}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <Badge variant="outline">ID</Badge>
                                    Número de Socio
                                </div>
                                <p className="font-mono text-lg font-medium">{member.id}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    Email
                                </div>
                                <p className="font-medium">{member.email}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    Teléfono
                                </div>
                                <p className="font-medium">{member.phone}</p>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    Dirección
                                </div>
                                <p className="font-medium">{member.address}</p>
                            </div>
                        </div>

                        <Separator />

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    Miembro desde
                                </div>
                                <p className="font-medium">{new Date(member.joinDate).toLocaleDateString("es-ES")}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <CreditCard className="h-4 w-4" />
                                    Tipo de Membresía
                                </div>
                                <Badge variant="success" className="text-sm">{member.type}</Badge>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <Anchor className="h-4 w-4" />
                                    Embarcaciones
                                </div>
                                <p className="font-medium text-lg">{member.boats}</p>
                            </div>
                        </div>

                        <Separator />

                        <div className="space-y-3">
                            <div className="text-sm font-medium text-muted-foreground">Intereses</div>
                            <div className="flex flex-wrap gap-2">
                                {member.interests.map((interest) => (
                                    <Badge key={interest} variant="secondary" className="px-4 py-2 text-sm capitalize">
                                        {interest}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {member.familyMembers.length > 0 && (
                            <>
                                <Separator />
                                <div className="space-y-3">
                                    <div className="text-sm font-medium text-muted-foreground">Familiares con Acceso</div>
                                    <div className="space-y-2">
                                        {member.familyMembers.map((family, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                                                <div>
                                                    <p className="font-medium">{family.name}</p>
                                                    <p className="text-sm text-muted-foreground">{family.relationship}</p>
                                                </div>
                                                <Badge variant={family.hasAccess ? "success" : "secondary"}>
                                                    {family.hasAccess ? "Con acceso" : "Sin acceso"}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="pt-4">
                            <Button className="rounded-xl">Editar Información</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
