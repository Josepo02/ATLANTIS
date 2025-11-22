import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Mail, Phone, Calendar, TrendingUp, Euro } from "lucide-react"
import type { Opportunity, OpportunityStage } from "@/lib/opportunities-data"
import { OPPORTUNITY_STAGES } from "@/lib/opportunities-data"

interface OpportunityCardProps {
    opportunity: Opportunity
    onStageChange?: (id: string, stage: OpportunityStage) => void
}

export function OpportunityCard({ opportunity, onStageChange }: OpportunityCardProps) {
    const currentStage = OPPORTUNITY_STAGES.find((s) => s.value === opportunity.stage)

    return (
        <Card className="border-none shadow-soft hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
            <div
                className={`absolute top-0 left-0 w-1 h-full ${currentStage?.color || "bg-slate-500"}`}
            />
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                            <AvatarFallback className="bg-primary/5 text-primary font-medium">
                                {opportunity.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base">{opportunity.name}</CardTitle>
                            <CardDescription className="text-xs">{opportunity.source}</CardDescription>
                        </div>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 rounded-full">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                            <DropdownMenuItem>Ver detalles</DropdownMenuItem>
                            <DropdownMenuItem>Editar</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel className="text-xs">Cambiar fase</DropdownMenuLabel>
                            {OPPORTUNITY_STAGES.filter(
                                (s) => !["won", "lost"].includes(s.value) && s.value !== opportunity.stage
                            ).map((stage) => (
                                <DropdownMenuItem
                                    key={stage.value}
                                    onClick={() => onStageChange?.(opportunity.id, stage.value)}
                                >
                                    {stage.label}
                                </DropdownMenuItem>
                            ))}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-emerald-600" onClick={() => onStageChange?.(opportunity.id, "won")}>
                                Marcar como ganada
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-rose-600" onClick={() => onStageChange?.(opportunity.id, "lost")}>
                                Marcar como perdida
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                    <Badge variant="outline" className="font-normal">
                        {currentStage?.label}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm font-bold text-primary">
                        <Euro className="h-3 w-3" />
                        {opportunity.estimatedValue.toLocaleString()}
                    </div>
                </div>

                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        <span className="truncate">{opportunity.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        <span>{opportunity.phone}</span>
                    </div>
                </div>

                {opportunity.interests.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {opportunity.interests.slice(0, 3).map((interest) => (
                            <Badge key={interest} variant="secondary" className="text-[10px] px-2 py-0.5 capitalize">
                                {interest}
                            </Badge>
                        ))}
                        {opportunity.interests.length > 3 && (
                            <Badge variant="secondary" className="text-[10px] px-2 py-0.5">
                                +{opportunity.interests.length - 3}
                            </Badge>
                        )}
                    </div>
                )}

                <div className="pt-2 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(opportunity.lastContactDate).toLocaleDateString("es-ES")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        <span className="font-medium">{opportunity.probability}%</span>
                    </div>
                </div>

                {opportunity.notes && (
                    <p className="text-xs text-muted-foreground italic line-clamp-2 pt-2">
                        "{opportunity.notes}"
                    </p>
                )}
            </CardContent>
        </Card>
    )
}
