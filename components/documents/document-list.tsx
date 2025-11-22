"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { FileText, Download, Trash2, Search, Eye } from "lucide-react"
import type { Document, DocumentType } from "@/lib/documents-data"
import { formatFileSize, getDocumentIcon, DOCUMENT_TYPES } from "@/lib/documents-data"
import { useState } from "react"

interface DocumentListProps {
    documents: Document[]
    onDelete?: (id: string) => void
    onView?: (document: Document) => void
}

export function DocumentList({ documents, onDelete, onView }: DocumentListProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const [typeFilter, setTypeFilter] = useState<DocumentType | "all">("all")

    const filteredDocs = documents.filter((doc) => {
        const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesType = typeFilter === "all" || doc.type === typeFilter
        return matchesSearch && matchesType
    })

    if (documents.length === 0) {
        return (
            <Card className="border-2 border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No hay documentos todavía</p>
                    <p className="text-sm text-muted-foreground/70">Sube tu primer documento para empezar</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Buscar documentos..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 rounded-xl"
                    />
                </div>
                <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as DocumentType | "all")}>
                    <SelectTrigger className="w-[200px] rounded-xl">
                        <SelectValue placeholder="Tipo" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todos los tipos</SelectItem>
                        {DOCUMENT_TYPES.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                                {type.icon} {type.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredDocs.map((doc) => (
                    <Card
                        key={doc.id}
                        className="group hover:shadow-lg transition-all duration-300 border-none shadow-soft cursor-pointer"
                        onClick={() => onView?.(doc)}
                    >
                        <CardContent className="p-6 space-y-4">
                            <div className="flex items-start justify-between">
                                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center text-2xl group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    {getDocumentIcon(doc.type)}
                                </div>
                                <Badge variant="secondary" className="text-[10px] uppercase">
                                    {DOCUMENT_TYPES.find((t) => t.value === doc.type)?.label}
                                </Badge>
                            </div>

                            <div>
                                <h3 className="font-medium text-sm truncate mb-1">{doc.name}</h3>
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>{formatFileSize(doc.size)}</span>
                                    <span>{new Date(doc.uploadDate).toLocaleDateString("es-ES")}</span>
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2 border-t">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="flex-1 hover:text-primary hover:bg-primary/5"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onView?.(doc)
                                    }}
                                >
                                    <Eye className="h-3 w-3 mr-1" />
                                    Ver
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="flex-1 hover:text-primary hover:bg-primary/5"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Download className="h-3 w-3 mr-1" />
                                    Descargar
                                </Button>
                                {onDelete && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="hover:text-destructive hover:bg-destructive/5"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            onDelete(doc.id)
                                        }}
                                    >
                                        <Trash2 className="h-3 w-3" />
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredDocs.length === 0 && (
                <Card className="border-2 border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                        <Search className="h-8 w-8 text-muted-foreground/30 mb-2" />
                        <p className="text-muted-foreground text-sm">No se encontraron documentos</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
