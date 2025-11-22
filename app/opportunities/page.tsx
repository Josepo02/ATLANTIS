"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { OpportunityCard } from "@/components/crm/opportunity-card"
import { MOCK_OPPORTUNITIES, OPPORTUNITY_STAGES, OPPORTUNITY_STATS, type OpportunityStage } from "@/lib/opportunities-data"
import { Plus, Search, TrendingUp, Euro, Target, Award } from "lucide-react"

export default function OpportunitiesPage() {
    const [opportunities, setOpportunities] = useState(MOCK_OPPORTUNITIES)
    const [searchTerm, setSearchTerm] = useState("")

    const handleStageChange = (id: string, newStage: OpportunityStage) => {
        setOpportunities((prev) =>
            prev.map((opp) => (opp.id === id ? { ...opp, stage: newStage } : opp))
        )
    }

    const filteredOpportunities = opportunities.filter(
        (opp) =>
            opp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            opp.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-soft border border-white/50 dark:border-slate-800">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-primary">Oportunidades</h2>
                    <p className="text-muted-foreground">Gestiona el pipeline de nuevos socios potenciales</p>
                </div>
                <Button className="shadow-lg shadow-primary/20 rounded-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Oportunidad
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-primary/10 dark:hover:border-primary/30 transition-all">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Target className="h-3 w-3" />
                        Total Activas
                    </p>
                    <p className="text-3xl font-bold text-primary dark:text-blue-400">{OPPORTUNITY_STATS.active}</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-emerald-500/20 dark:hover:border-emerald-500/30 transition-all">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Award className="h-3 w-3" />
                        Ganadas
                    </p>
                    <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{OPPORTUNITY_STATS.won}</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-amber-500/20 dark:hover:border-amber-500/30 transition-all">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Euro className="h-3 w-3" />
                        Valor Esperado
                    </p>
                    <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                        €{Math.round(OPPORTUNITY_STATS.expectedValue).toLocaleString()}
                    </p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-transparent hover:border-blue-500/20 dark:hover:border-blue-500/30 transition-all">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                        <TrendingUp className="h-3 w-3" />
                        Tasa Conversión
                    </p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{OPPORTUNITY_STATS.conversionRate.toFixed(0)}%</p>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Buscar oportunidades por nombre o email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-slate-800 shadow-sm border-transparent focus:bg-white dark:focus:bg-slate-800 transition-all rounded-xl h-11"
                />
            </div>

            {/* Pipeline Tabs */}
            <Tabs defaultValue="all" className="space-y-4">
                <TabsList className="bg-white dark:bg-slate-900 shadow-sm rounded-xl">
                    <TabsTrigger value="all">Todas ({filteredOpportunities.length})</TabsTrigger>
                    {OPPORTUNITY_STAGES.filter((s) => !["won", "lost"].includes(s.value)).map((stage) => (
                        <TabsTrigger key={stage.value} value={stage.value}>
                            {stage.label} ({filteredOpportunities.filter((o) => o.stage === stage.value).length})
                        </TabsTrigger>
                    ))}
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredOpportunities.map((opportunity) => (
                            <OpportunityCard
                                key={opportunity.id}
                                opportunity={opportunity}
                                onStageChange={handleStageChange}
                            />
                        ))}
                    </div>
                </TabsContent>

                {OPPORTUNITY_STAGES.filter((s) => !["won", "lost"].includes(s.value)).map((stage) => (
                    <TabsContent key={stage.value} value={stage.value} className="space-y-4">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredOpportunities
                                .filter((o) => o.stage === stage.value)
                                .map((opportunity) => (
                                    <OpportunityCard
                                        key={opportunity.id}
                                        opportunity={opportunity}
                                        onStageChange={handleStageChange}
                                    />
                                ))}
                        </div>
                        {filteredOpportunities.filter((o) => o.stage === stage.value).length === 0 && (
                            <Card className="border-2 border-dashed">
                                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                    <Target className="h-12 w-12 text-muted-foreground/30 mb-4" />
                                    <p className="text-muted-foreground">
                                        No hay oportunidades en la fase "{stage.label}"
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    )
}
