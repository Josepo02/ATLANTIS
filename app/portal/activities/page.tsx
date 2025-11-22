"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Clock, Check } from "lucide-react"

const activities = [
    {
        id: 1,
        name: "Yoga Matinal",
        category: "ioga",
        date: "2024-02-15",
        time: "08:00 - 09:00",
        location: "Sala Fitness",
        spots: 15,
        enrolled: 8,
        price: 0,
    },
    {
        id: 2,
        name: "Regata de Verano",
        category: "regates",
        date: "2024-07-20",
        time: "10:00 - 14:00",
        location: "Marina Principal",
        spots: 30,
        enrolled: 22,
        price: 25,
    },
    {
        id: 3,
        name: "Clase de Kitesurf",
        category: "kitesurf",
        date: "2024-03-10",
        time: "11:00 - 13:00",
        location: "Playa Norte",
        spots: 10,
        enrolled: 7,
        price: 45,
    },
    {
        id: 4,
        name: "Gimnasio - Sesión Abierta",
        category: "gimnàs",
        date: "2024-02-01",
        time: "18:00 - 20:00",
        location: "Gimnasio",
        spots: 25,
        enrolled: 12,
        price: 0,
    },
]

export default function PortalActivitiesPage() {
    const [enrolled, setEnrolled] = useState<number[]>([])

    const toggleEnroll = (id: number) => {
        setEnrolled((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
                    <h1 className="text-3xl font-bold tracking-tight text-primary mb-2">Actividades y Eventos</h1>
                    <p className="text-muted-foreground">Reserva tu plaza en las actividades del club</p>
                </div>

                <div className="grid gap-6">
                    {activities.map((activity) => {
                        const isEnrolled = enrolled.includes(activity.id)
                        const spotsLeft = activity.spots - activity.enrolled
                        const isFull = spotsLeft <= 0

                        return (
                            <Card key={activity.id} className="border-none shadow-soft hover:shadow-lg transition-all">
                                <CardHeader>
                                    <div className="flex items-start justify-between flex-wrap gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <CardTitle className="text-xl">{activity.name}</CardTitle>
                                                <Badge variant="outline" className="capitalize">{activity.category}</Badge>
                                                {isEnrolled && <Badge variant="success"><Check className="h-3 w-3 mr-1" />Inscrito</Badge>}
                                            </div>
                                            <CardDescription>
                                                {activity.price > 0 ? `€${activity.price} por persona` : "Gratis para socios"}
                                            </CardDescription>
                                        </div>
                                        <Button
                                            onClick={() => toggleEnroll(activity.id)}
                                            disabled={isFull && !isEnrolled}
                                            className="rounded-full"
                                            variant={isEnrolled ? "outline" : "default"}
                                        >
                                            {isEnrolled ? "Cancelar Reserva" : isFull ? "Completo" : "Reservar Plaza"}
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            <span>{new Date(activity.date).toLocaleDateString("es-ES")}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Clock className="h-4 w-4" />
                                            <span>{activity.time}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <MapPin className="h-4 w-4" />
                                            <span>{activity.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Users className="h-4 w-4" />
                                            <span>{spotsLeft} plazas libres</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
