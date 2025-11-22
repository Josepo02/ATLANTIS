"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Filter, X } from "lucide-react"
import type { MemberStatus, MemberType } from "@/lib/members-data"

const AVAILABLE_INTERESTS = [
    "gimnàs",
    "ioga",
    "kitesurf",
    "paddlesurf",
    "regates",
    "pescadors",
    "base nàutica",
]

export interface MemberFilters {
    types: MemberType[]
    statuses: MemberStatus[]
    interests: string[]
    hasDebt: boolean | null
    hasBoats: boolean | null
}

interface AdvancedFilterProps {
    filters: MemberFilters
    onFiltersChange: (filters: MemberFilters) => void
}

export function AdvancedMemberFilter({ filters, onFiltersChange }: AdvancedFilterProps) {
    const [open, setOpen] = useState(false)

    const activeFiltersCount =
        filters.types.length +
        filters.statuses.length +
        filters.interests.length +
        (filters.hasDebt !== null ? 1 : 0) +
        (filters.hasBoats !== null ? 1 : 0)

    const toggleType = (type: MemberType) => {
        const newTypes = filters.types.includes(type)
            ? filters.types.filter((t) => t !== type)
            : [...filters.types, type]
        onFiltersChange({ ...filters, types: newTypes })
    }

    const toggleStatus = (status: MemberStatus) => {
        const newStatuses = filters.statuses.includes(status)
            ? filters.statuses.filter((s) => s !== status)
            : [...filters.statuses, status]
        onFiltersChange({ ...filters, statuses: newStatuses })
    }

    const toggleInterest = (interest: string) => {
        const newInterests = filters.interests.includes(interest)
            ? filters.interests.filter((i) => i !== interest)
            : [...filters.interests, interest]
        onFiltersChange({ ...filters, interests: newInterests })
    }

    const clearFilters = () => {
        onFiltersChange({
            types: [],
            statuses: [],
            interests: [],
            hasDebt: null,
            hasBoats: null,
        })
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" className="rounded-xl border-dashed bg-white/50 relative">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtros Avanzados
                    {activeFiltersCount > 0 && (
                        <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px]">
                            {activeFiltersCount}
                        </Badge>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 rounded-xl shadow-lg" align="start">
                <div className="p-4 border-b bg-muted/30">
                    <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                            <Filter className="h-4 w-4" />
                            Filtros Avanzados
                        </h4>
                        {activeFiltersCount > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFilters}
                                className="h-7 text-xs hover:text-destructive"
                            >
                                <X className="h-3 w-3 mr-1" />
                                Limpiar todo
                            </Button>
                        )}
                    </div>
                </div>

                <div className="p-4 space-y-4 max-h-[400px] overflow-y-auto">
                    {/* Tipo de Socio */}
                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">
                            Tipo de Socio
                        </Label>
                        <div className="space-y-2">
                            {(["Premium", "Regular", "Transit"] as MemberType[]).map((type) => (
                                <div key={type} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`type-${type}`}
                                        checked={filters.types.includes(type)}
                                        onCheckedChange={() => toggleType(type)}
                                    />
                                    <label
                                        htmlFor={`type-${type}`}
                                        className="text-sm cursor-pointer flex-1 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        {type}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Separator />

                    {/* Estado */}
                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">
                            Estado
                        </Label>
                        <div className="space-y-2">
                            {(["Active", "Inactive", "Pending", "Suspended"] as MemberStatus[]).map((status) => (
                                <div key={status} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`status-${status}`}
                                        checked={filters.statuses.includes(status)}
                                        onCheckedChange={() => toggleStatus(status)}
                                    />
                                    <label
                                        htmlFor={`status-${status}`}
                                        className="text-sm cursor-pointer flex-1"
                                    >
                                        {status}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Separator />

                    {/* Intereses */}
                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">
                            Intereses
                        </Label>
                        <div className="space-y-2">
                            {AVAILABLE_INTERESTS.map((interest) => (
                                <div key={interest} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`interest-${interest}`}
                                        checked={filters.interests.includes(interest)}
                                        onCheckedChange={() => toggleInterest(interest)}
                                    />
                                    <label
                                        htmlFor={`interest-${interest}`}
                                        className="text-sm cursor-pointer flex-1 capitalize"
                                    >
                                        {interest}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Separator />

                    {/* Otros filtros */}
                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">
                            Otros Filtros
                        </Label>
                        <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="has-debt"
                                    checked={filters.hasDebt === true}
                                    onCheckedChange={(checked) =>
                                        onFiltersChange({ ...filters, hasDebt: checked ? true : null })
                                    }
                                />
                                <label htmlFor="has-debt" className="text-sm cursor-pointer flex-1">
                                    Con deuda pendiente
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="has-boats"
                                    checked={filters.hasBoats === true}
                                    onCheckedChange={(checked) =>
                                        onFiltersChange({ ...filters, hasBoats: checked ? true : null })
                                    }
                                />
                                <label htmlFor="has-boats" className="text-sm cursor-pointer flex-1">
                                    Con embarcaciones
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t bg-muted/30">
                    <Button onClick={() => setOpen(false)} className="w-full rounded-xl">
                        Aplicar Filtros
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    )
}
