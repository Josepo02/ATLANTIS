export type MemberStatus = "Active" | "Inactive" | "Pending" | "Suspended"
export type MemberType = "Premium" | "Regular" | "Transit"

export interface FamilyMember {
  name: string
  relationship: string
  hasAccess: boolean
  dob: string
}

export interface Member {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  type: MemberType
  status: MemberStatus
  joinDate: string
  avatar?: string
  boats: number
  balance: number
  // CRM fields
  interests: string[]
  address: string
  nationality: string
  dni: string
  bankAccount: string
  familyMembers: FamilyMember[]
  // Analytics
  yearlySpending: number
  hoursAtClub: number
}

export const MOCK_MEMBERS: Member[] = [
  {
    id: "MEM-001",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
    type: "Premium",
    status: "Active",
    joinDate: "2022-03-15",
    avatar: "/placeholder.svg?key=1",
    boats: 2,
    balance: 0,
    interests: ["regates", "base nàutica", "paddlesurf"],
    address: "123 Marina Bay Blvd, Miami, FL",
    nationality: "USA",
    dni: "12345678A",
    bankAccount: "ES12 3456 7890 1234 5678",
    familyMembers: [
      { name: "Jane Doe", relationship: "Spouse", hasAccess: true, dob: "1985-05-20" },
      { name: "Jack Doe", relationship: "Son", hasAccess: true, dob: "2010-08-15" },
    ],
    yearlySpending: 4250,
    hoursAtClub: 180,
  },
  {
    id: "MEM-002",
    firstName: "Sarah",
    lastName: "Smith",
    email: "sarah.s@example.com",
    phone: "+1 987 654 321",
    type: "Regular",
    status: "Active",
    joinDate: "2023-06-10",
    avatar: "/placeholder.svg?key=2",
    boats: 1,
    balance: -450.0,
    interests: ["gimnàs", "ioga", "kitesurf"],
    address: "456 Ocean Drive, Los Angeles, CA",
    nationality: "USA",
    dni: "87654321B",
    bankAccount: "ES98 7654 3210 9876 5432",
    familyMembers: [],
    yearlySpending: 2100,
    hoursAtClub: 95,
  },
  {
    id: "MEM-003",
    firstName: "Robert",
    lastName: "Johnson",
    email: "rob.j@example.com",
    phone: "+1 555 000 123",
    type: "Premium",
    status: "Inactive",
    joinDate: "2021-01-20",
    avatar: "/placeholder.svg?key=3",
    boats: 0,
    balance: 0,
    interests: ["pescadors"],
    address: "789 Coastal Ave, San Diego, CA",
    nationality: "USA",
    dni: "11223344C",
    bankAccount: "ES11 2233 4455 6677 8899",
    familyMembers: [
      { name: "Lisa Johnson", relationship: "Spouse", hasAccess: true, dob: "1978-11-12" },
    ],
    yearlySpending: 800,
    hoursAtClub: 20,
  },
  {
    id: "MEM-004",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.d@example.com",
    phone: "+1 444 555 666",
    type: "Transit",
    status: "Pending",
    joinDate: "2024-01-05",
    avatar: "/placeholder.svg?key=4",
    boats: 0,
    balance: 0,
    interests: ["base nàutica", "regates"],
    address: "321 Harbor St, Seattle, WA",
    nationality: "Canada",
    dni: "55667788D",
    bankAccount: "ES55 6677 8899 0011 2233",
    familyMembers: [],
    yearlySpending: 350,
    hoursAtClub: 12,
  },
  {
    id: "MEM-005",
    firstName: "Michael",
    lastName: "Brown",
    email: "m.brown@example.com",
    phone: "+1 777 888 999",
    type: "Premium",
    status: "Suspended",
    joinDate: "2022-11-12",
    avatar: "/placeholder.svg?key=5",
    boats: 1,
    balance: -1200.5,
    interests: ["gimnàs", "regates", "paddlesurf", "kitesurf"],
    address: "654 Beach Road, Miami Beach, FL",
    nationality: "UK",
    dni: "99887766E",
    bankAccount: "ES99 8877 6655 4433 2211",
    familyMembers: [
      { name: "Anna Brown", relationship: "Spouse", hasAccess: false, dob: "1990-03-25" },
      { name: "Sophie Brown", relationship: "Daughter", hasAccess: true, dob: "2015-07-08" },
    ],
    yearlySpending: 5800,
    hoursAtClub: 220,
  },
  {
    id: "MEM-006",
    firstName: "Maria",
    lastName: "Garcia",
    email: "maria.g@example.com",
    phone: "+34 611 222 333",
    type: "Regular",
    status: "Active",
    joinDate: "2023-02-18",
    avatar: "/placeholder.svg?key=6",
    boats: 1,
    balance: 150,
    interests: ["ioga", "base nàutica"],
    address: "Passeig Marítim 45, Barcelona",
    nationality: "Spain",
    dni: "44556677F",
    bankAccount: "ES44 5566 7788 9900 1122",
    familyMembers: [],
    yearlySpending: 1850,
    hoursAtClub: 85,
  },
]

