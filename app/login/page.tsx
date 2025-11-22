"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Anchor, Lock, Mail, User } from "lucide-react"
import { MOCK_USERS, ROLE_PERMISSIONS } from "@/lib/users-data"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [selectedRole, setSelectedRole] = useState<string>("admin")

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        // Simulado - en producción validaría credenciales
        localStorage.setItem("currentUser", selectedRole)
        router.push("/")
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
                {/* Left side - Branding */}
                <div className="hidden md:block space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="h-16 w-16 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg">
                            <Anchor className="h-8 w-8" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-primary">ATLANTIS</h1>
                            <p className="text-muted-foreground font-medium">Yacht Club Manager</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tight">Welcome Back</h2>
                        <p className="text-lg text-muted-foreground">
                            Sign in to access your nautical club management dashboard
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        {Object.entries(ROLE_PERMISSIONS).map(([role, perm]) => (
                            <Card
                                key={role}
                                className={`border-2 cursor-pointer transition-all ${selectedRole === role ? "border-primary bg-primary/5" : "border-transparent"
                                    }`}
                                onClick={() => setSelectedRole(role)}
                            >
                                <CardContent className="p-4">
                                    <h4 className="font-semibold text-sm mb-1">{perm.label}</h4>
                                    <p className="text-xs text-muted-foreground">{perm.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Right side - Login Form */}
                <Card className="border-none shadow-2xl">
                    <CardHeader>
                        <CardTitle>Sign In</CardTitle>
                        <CardDescription>
                            Enter your credentials to access the system
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="admin@atlantis.com"
                                        className="pl-10 rounded-xl"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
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

                            <div className="space-y-2">
                                <Label htmlFor="role">Sign in as</Label>
                                <Select value={selectedRole} onValueChange={setSelectedRole}>
                                    <SelectTrigger id="role" className="rounded-xl">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(ROLE_PERMISSIONS).map(([role, perm]) => (
                                            <SelectItem key={role} value={role}>
                                                <div className="flex items-center gap-2">
                                                    <User className="h-4 w-4" />
                                                    {perm.label}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button type="submit" className="w-full rounded-xl shadow-lg shadow-primary/20">
                                Sign In
                            </Button>

                            <div className="text-center text-sm text-muted-foreground pt-4">
                                <p>Demo credentials: any email + any password</p>
                                <p className="text-xs mt-1">Select role above to simulate different user types</p>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
