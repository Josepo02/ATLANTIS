"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"

interface NewInvoiceDialogProps {
    open?: boolean
    onOpenChange?: (open: boolean) => void
    trigger?: React.ReactNode
}

export function NewInvoiceDialog({ open, onOpenChange, trigger }: NewInvoiceDialogProps) {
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
                    New Invoice
                </Button>
            )}
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Create New Invoice</DialogTitle>
                    <DialogDescription>
                        Generate a new invoice for a member. Add line items and details.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="member">Member *</Label>
                        <Select>
                            <SelectTrigger id="member">
                                <SelectValue placeholder="Select member" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="MEM-001">John Doe (MEM-001)</SelectItem>
                                <SelectItem value="MEM-002">Sarah Smith (MEM-002)</SelectItem>
                                <SelectItem value="MEM-003">Robert Johnson (MEM-003)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="dueDate">Due Date *</Label>
                            <Input id="dueDate" type="date" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="amount">Amount (€) *</Label>
                            <Input id="amount" type="number" step="0.01" placeholder="450.00" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="concept">Concept *</Label>
                        <Select>
                            <SelectTrigger id="concept">
                                <SelectValue placeholder="Select concept" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="monthly">Monthly Fee</SelectItem>
                                <SelectItem value="berth">Berth Rental</SelectItem>
                                <SelectItem value="fuel">Fuel</SelectItem>
                                <SelectItem value="electricity">Electricity</SelectItem>
                                <SelectItem value="water">Water</SelectItem>
                                <SelectItem value="crane">Crane Service</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Additional details..." rows={3} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button>
                    <Button onClick={() => handleOpenChange(false)}>Create Invoice</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
