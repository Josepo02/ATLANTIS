export interface User {
    id: string
    email: string
    name: string
    role: "admin" | "manager" | "staff" | "member"
    avatar?: string
    clubId: string
}

export const MOCK_USERS: User[] = [
    {
        id: "USR-001",
        email: "admin@atlantis.com",
        name: "Admin User",
        role: "admin",
        avatar: "/admin-interface.png",
        clubId: "CLUB-001",
    },
    {
        id: "USR-002",
        email: "manager@atlantis.com",
        name: "Marina Manager",
        role: "manager",
        avatar: "/placeholder.svg",
        clubId: "CLUB-001",
    },
    {
        id: "USR-003",
        email: "staff@atlantis.com",
        name: "Staff Member",
        role: "staff",
        avatar: "/placeholder.svg",
        clubId: "CLUB-001",
    },
    {
        id: "MEM-001",
        email: "john.doe@example.com",
        name: "John Doe",
        role: "member",
        avatar: "/placeholder.svg?key=1",
        clubId: "CLUB-001",
    },
]

export const ROLE_PERMISSIONS = {
    admin: {
        label: "Administrator",
        description: "Full access to all features",
        color: "rose",
        permissions: ["all"],
    },
    manager: {
        label: "Marina Manager",
        description: "Manage members, berths, and billing",
        color: "blue",
        permissions: ["members", "berths", "boats", "billing", "activities", "reports"],
    },
    staff: {
        label: "Staff",
        description: "View and manage daily operations",
        color: "emerald",
        permissions: ["members:read", "berths:read", "tasks", "access"],
    },
    member: {
        label: "Member",
        description: "Access to member portal only",
        color: "slate",
        permissions: ["portal"],
    },
} as const
