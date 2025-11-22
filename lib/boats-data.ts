import type { Boat } from "./map-data"

export interface BoatDetails extends Boat {
  registrationNumber: string
  year: number
  make: string
  model: string
  color: string
  hullType: "Monohull" | "Catamaran" | "Trimaran"
  engineType: "Sail" | "Motor" | "Hybrid"
  maxSpeed: number
  fuelCapacity: number
  insurance: {
    provider: string
    policyNumber: string
    expiryDate: string
  }
  currentBerth?: string
  status: "Active" | "Maintenance" | "Storage" | "Sold"
}

export const MOCK_BOATS: BoatDetails[] = [
  {
    id: "BOAT-001",
    name: "Sea Spirit",
    registrationNumber: "YT-12345-A",
    type: "Sailing Yacht",
    year: 2020,
    make: "Beneteau",
    model: "Oceanis 40.1",
    length: 12.5,
    color: "White/Blue",
    hullType: "Monohull",
    engineType: "Sail",
    maxSpeed: 8.5,
    fuelCapacity: 200,
    owner: "John Doe",
    insurance: {
      provider: "Marine Insurance Co",
      policyNumber: "MIC-2024-001",
      expiryDate: "2025-06-30",
    },
    currentBerth: "A-05",
    status: "Active",
    image: "/placeholder.svg?key=8arvp",
  },
  {
    id: "BOAT-002",
    name: "Ocean Master",
    registrationNumber: "YT-67890-B",
    type: "Motor Yacht",
    year: 2019,
    make: "Azimut",
    model: "S6",
    length: 18.3,
    color: "Pearl White",
    hullType: "Monohull",
    engineType: "Motor",
    maxSpeed: 35,
    fuelCapacity: 2800,
    owner: "Sarah Smith",
    insurance: {
      provider: "Yacht Shield Insurance",
      policyNumber: "YSI-2024-445",
      expiryDate: "2025-03-15",
    },
    currentBerth: "B-03",
    status: "Active",
    image: "/placeholder.svg?key=nvxrn",
  },
  {
    id: "BOAT-003",
    name: "Wind Dancer",
    registrationNumber: "YT-24680-C",
    type: "Sailing Yacht",
    year: 2022,
    make: "Jeanneau",
    model: "Sun Odyssey 440",
    length: 13.4,
    color: "Navy Blue",
    hullType: "Monohull",
    engineType: "Sail",
    maxSpeed: 9.2,
    fuelCapacity: 220,
    owner: "Michael Johnson",
    insurance: {
      provider: "Marine Insurance Co",
      policyNumber: "MIC-2024-112",
      expiryDate: "2025-12-01",
    },
    currentBerth: "A-12",
    status: "Active",
    image: "/placeholder.svg?key=5kmxm",
  },
  {
    id: "BOAT-004",
    name: "The Titan",
    registrationNumber: "YT-13579-D",
    type: "Superyacht",
    year: 2021,
    make: "Sunseeker",
    model: "88 Yacht",
    length: 27.0,
    color: "Metallic Grey",
    hullType: "Monohull",
    engineType: "Motor",
    maxSpeed: 42,
    fuelCapacity: 7500,
    owner: "Robert Williams",
    insurance: {
      provider: "Global Yacht Insurance",
      policyNumber: "GYI-2024-999",
      expiryDate: "2025-09-20",
    },
    currentBerth: "C-02",
    status: "Active",
    image: "/placeholder.svg?key=jxusm",
  },
  {
    id: "BOAT-005",
    name: "Catamaran Dream",
    registrationNumber: "YT-98765-E",
    type: "Sailing Catamaran",
    year: 2023,
    make: "Lagoon",
    model: "42",
    length: 12.8,
    color: "White",
    hullType: "Catamaran",
    engineType: "Hybrid",
    maxSpeed: 10.5,
    fuelCapacity: 400,
    owner: "Emily Davis",
    insurance: {
      provider: "Marine Insurance Co",
      policyNumber: "MIC-2024-223",
      expiryDate: "2026-01-10",
    },
    status: "Maintenance",
    image: "/placeholder.svg?key=sx8kp",
  },
  {
    id: "BOAT-006",
    name: "Speedster",
    registrationNumber: "YT-55555-F",
    type: "Motor Yacht",
    year: 2018,
    make: "Princess",
    model: "V50",
    length: 15.7,
    color: "Black/Silver",
    hullType: "Monohull",
    engineType: "Motor",
    maxSpeed: 38,
    fuelCapacity: 1800,
    owner: "David Brown",
    insurance: {
      provider: "Yacht Shield Insurance",
      policyNumber: "YSI-2024-778",
      expiryDate: "2025-05-05",
    },
    currentBerth: "B-08",
    status: "Active",
    image: "/placeholder.svg?key=9e2m7",
  },
]
