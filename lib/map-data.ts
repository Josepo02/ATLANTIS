export type BerthStatus = "occupied" | "available" | "transit" | "maintenance" | "reserved"

export interface Boat {
  id: string
  name: string
  type: string
  length: number
  owner: string
  image?: string
}

export interface Berth {
  id: string
  number: string
  type: "small" | "medium" | "large" | "superyacht"
  status: BerthStatus
  dimensions: string
  x: number
  y: number
  rotation: number
  boat?: Boat
  section: string
  // Consumption tracking
  waterConsumption: number // liters per month
  electricityConsumption: number // kWh per month
}

// Helper to generate berths
const generateBerths = (): Berth[] => {
  const berths: Berth[] = []
  const statuses: BerthStatus[] = ["occupied", "occupied", "occupied", "available", "reserved", "transit"]

  // Pontoon A (Top, Horizontal)
  // 20 berths, 10 on top side, 10 on bottom side
  for (let i = 1; i <= 20; i++) {
    const isTop = i <= 10
    const xOffset = isTop ? (i - 1) * 40 : (i - 11) * 40

    berths.push({
      id: `A-${i}`,
      number: `A-${i.toString().padStart(2, "0")}`,
      type: "medium",
      status: statuses[Math.floor(Math.random() * statuses.length)],
      dimensions: "12x4m",
      x: 150 + xOffset,
      y: isTop ? 100 : 160,
      rotation: isTop ? 180 : 0,
      section: "A",
      waterConsumption: Math.floor(Math.random() * 500) + 100,
      electricityConsumption: Math.floor(Math.random() * 300) + 50,
      boat:
        Math.random() > 0.3
          ? {
            id: `boat-${i}`,
            name: `Sea Spirit ${i}`,
            type: "Sailing Yacht",
            length: 11.5,
            owner: "John Doe",
          }
          : undefined,
    })
  }

  // Pontoon B (Middle, Horizontal)
  for (let i = 1; i <= 16; i++) {
    const isTop = i <= 8
    const xOffset = isTop ? (i - 1) * 50 : (i - 9) * 50

    berths.push({
      id: `B-${i}`,
      number: `B-${i.toString().padStart(2, "0")}`,
      type: "large",
      status: statuses[Math.floor(Math.random() * statuses.length)],
      dimensions: "15x5m",
      x: 150 + xOffset,
      y: isTop ? 300 : 360,
      rotation: isTop ? 180 : 0,
      section: "B",
      waterConsumption: Math.floor(Math.random() * 800) + 200,
      electricityConsumption: Math.floor(Math.random() * 500) + 100,
      boat:
        Math.random() > 0.4
          ? {
            id: `boat-b-${i}`,
            name: `Ocean Master ${i}`,
            type: "Motor Yacht",
            length: 14.2,
            owner: "Jane Smith",
          }
          : undefined,
    })
  }

  // Pontoon C (Bottom, Horizontal - Superyachts)
  for (let i = 1; i <= 6; i++) {
    berths.push({
      id: `C-${i}`,
      number: `C-${i.toString().padStart(2, "0")}`,
      type: "superyacht",
      status: Math.random() > 0.5 ? "occupied" : "available",
      dimensions: "30x8m",
      x: 150 + (i - 1) * 80,
      y: 550,
      rotation: 180,
      section: "C",
      waterConsumption: Math.floor(Math.random() * 2000) + 500,
      electricityConsumption: Math.floor(Math.random() * 1500) + 300,
      boat:
        Math.random() > 0.5
          ? {
            id: `boat-c-${i}`,
            name: `The Titan ${i}`,
            type: "Superyacht",
            length: 28.5,
            owner: "Global Corp",
          }
          : undefined,
    })
  }

  return berths
}

export const MOCK_BERTHS = generateBerths()

export const MAP_STATS = {
  total: MOCK_BERTHS.length,
  occupied: MOCK_BERTHS.filter((b) => b.status === "occupied").length,
  available: MOCK_BERTHS.filter((b) => b.status === "available").length,
  transit: MOCK_BERTHS.filter((b) => b.status === "transit").length,
  maintenance: MOCK_BERTHS.filter((b) => b.status === "maintenance").length,
  reserved: MOCK_BERTHS.filter((b) => b.status === "reserved").length,
}
