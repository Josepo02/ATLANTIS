"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Lock, QrCode, Anchor } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function PortalLoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        // Simulado - en producción validaría credenciales
        router.push("/portal/dashboard")
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary text-white mb-4 shadow-lg">
                        <Anchor className="h-8 w-8" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Portal del Socio</h1>
                    <p className="text-muted-foreground">Accede a tu cuenta de Atlàntis</p>
                </div>

                <Card className="border-none shadow-2xl">
                    <CardHeader>
                        <CardTitle>Iniciar Sesión</CardTitle>
                        <CardDescription>Elige tu método de acceso preferido</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="email" className="w-full">
                            <TabsList className="grid w-full grid-cols-2 mb-6">
                                <TabsTrigger value="email">Email</TabsTrigger>
                                <TabsTrigger value="qr">Código QR</TabsTrigger>
                            </TabsList>

                            <TabsContent value="email">
                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="tu@email.com"
                                                className="pl-10 rounded-xl"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password">Contraseña</Label>
                                            <Button variant="link" className="p-0 h-auto text-xs">
                                                ¿Olvidaste tu contraseña?
                                            </Button>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="••••••••"
                                                className="pl-10 rounded-xl"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <Button type="submit" className="w-full rounded-xl shadow-lg shadow-primary/20">
                                        Acceder
                                    </Button>
                                </form>
                            </TabsContent>

                            <TabsContent value="qr">
                                <div className="text-center py-8 space-y-6">
                                    <div className="inline-flex items-center justify-center h-48 w-48 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 mx-auto">
                                        <QrCode className="h-16 w-16 text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium mb-2">Escanea tu código QR</p>
                                        <p className="text-sm text-muted-foreground">
                                            Usa la cámara de tu dispositivo para escanear el código QR que recibiste en tu tarjeta de socio
                                        </p>
                                    </div>
                                    <Button variant="outline" className="rounded-xl">
                                        Activar Cámara
                                    </Button>
                                </div>
                            </TabsContent>
                        </Tabs>

                        <div className="mt-6 text-center text-sm text-muted-foreground">
                            ¿No tienes cuenta?{" "}
                            <Button variant="link" className="p-0 h-auto" asChild>
                                <Link href="/portal">Solicitar acceso</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-6 text-center">
                    <Button variant="ghost" asChild className="text-sm">
                        <Link href="/">← Volver al sitio principal</Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
