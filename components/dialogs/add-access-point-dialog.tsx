"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"

interface AddAccessPointDialogProps {
    open?: boolean
    onOpenChange?: (open: boolean) => void
    trigger?: React.ReactNode
}

export function AddAccessPointDialog({ open, onOpenChange, trigger }: AddAccessPointDialogProps) {
    const [isOpen, setIsOpen] = useState(false)

    const handleOpenChange = (value: boolean) => {
        setIsOpen(value)
        onOpenChange?.(value)
    }

    return (
        <Dialog open={open ?? isOpen} onOpenChange={handleOpenChange}>
            {trigger || (
                <Button onClick={() => handleOpenChange(true)} className="rounded-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Access Point
                </Button>
            )}
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Add New Access Point</DialogTitle>
                    <DialogDescription>
                        Configure a new entrance gate or access point for the club.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Access Point Name *</Label>
                        <Input id="name" placeholder="e.g., North Entrance" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="location">Location *</Label>
                        <Input id="location" placeholder="e.g., Dock 2, Building A" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Additional details about this access point..." rows={3} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button>
                    <Button onClick={() => handleOpenChange(false)}>Add Access Point</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
