"use client"

import { useCallback, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileIcon, X } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DocumentType } from "@/lib/documents-data"

interface DocumentUploadProps {
    onUpload: (files: File[], type: DocumentType) => void
    documentType: DocumentType
    className?: string
}

export function DocumentUpload({ onUpload, documentType, className }: DocumentUploadProps) {
    const [isDragging, setIsDragging] = useState(false)
    const [selectedFiles, setSelectedFiles] = useState<File[]>([])

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
    }, [])

    const handleDragIn = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
            setIsDragging(true)
        }
    }, [])

    const handleDragOut = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault()
            e.stopPropagation()
            setIsDragging(false)

            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                const files = Array.from(e.dataTransfer.files)
                setSelectedFiles((prev) => [...prev, ...files])
            }
        },
        []
    )

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const files = Array.from(e.target.files)
            setSelectedFiles((prev) => [...prev, ...files])
        }
    }

    const removeFile = (index: number) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    }

    const handleUpload = () => {
        if (selectedFiles.length > 0) {
            onUpload(selectedFiles, documentType)
            setSelectedFiles([])
        }
    }

    return (
        <div className={cn("space-y-4", className)}>
            <Card
                onDragEnter={handleDragIn}
                onDragLeave={handleDragOut}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={cn(
                    "border-2 border-dashed transition-all cursor-pointer hover:border-primary/50 hover:bg-primary/5",
                    isDragging && "border-primary bg-primary/10 scale-105",
                    "relative overflow-hidden"
                )}
            >
                <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center justify-center p-12 text-center">
                        <Upload
                            className={cn(
                                "h-12 w-12 mb-4 transition-colors",
                                isDragging ? "text-primary" : "text-muted-foreground/50"
                            )}
                        />
                        <p className="text-sm font-medium mb-1">
                            {isDragging ? "¡Suelta los archivos aquí!" : "Arrastra archivos o haz clic para seleccionar"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            PDF, JPG, PNG hasta 10MB
                        </p>
                    </div>
                    <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileSelect}
                    />
                </label>
            </Card>

            {selectedFiles.length > 0 && (
                <div className="space-y-2">
                    <p className="text-sm font-medium">
                        Archivos seleccionados ({selectedFiles.length})
                    </p>
                    <div className="space-y-2">
                        {selectedFiles.map((file, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 rounded-lg border bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                            >
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <FileIcon className="h-4 w-4 text-primary flex-shrink-0" />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium truncate">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {(file.size / 1024).toFixed(1)} KB
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeFile(index)}
                                    className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                    <Button onClick={handleUpload} className="w-full rounded-xl">
                        <Upload className="mr-2 h-4 w-4" />
                        Subir {selectedFiles.length} archivo{selectedFiles.length > 1 ? "s" : ""}
                    </Button>
                </div>
            )}
        </div>
    )
}
