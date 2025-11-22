export type OpportunityStage = "contact" | "visit" | "proposal" | "negotiation" | "won" | "lost"

export interface Opportunity {
    id: string
    name: string
    email: string
    phone: string
    stage: OpportunityStage
    source: string
    estimatedValue: number
    probability: number
    notes: string
    createdDate: string
    lastContactDate: string
    expectedCloseDate: string
    interests: string[]
}

export const OPPORTUNITY_STAGES: { value: OpportunityStage; label: string; color: string }[] = [
    { value: "contact", label: "Contacto Inicial", color: "bg-slate-500" },
    { value: "visit", label: "Visita", color: "bg-blue-500" },
    { value: "proposal", label: "Propuesta", color: "bg-purple-500" },
    { value: "negotiation", label: "Negociación", color: "bg-amber-500" },
    { value: "won", label: "Ganado", color: "bg-emerald-500" },
    { value: "lost", label: "Perdido", color: "bg-rose-500" },
]

export const MOCK_OPPORTUNITIES: Opportunity[] = [
    {
        id: "OPP-001",
        name: "Carlos Martínez",
        email: "carlos.m@example.com",
        phone: "+34 666 777 888",
        stage: "visit",
        source: "Referencia de socio",
        estimatedValue: 4500,
        probability: 60,
        notes: "Interesado en amarre para velero de 12m. Busca plaza permanente.",
        createdDate: "2024-01-10",
        lastContactDate: "2024-01-20",
        expectedCloseDate: "2024-02-15",
        interests: ["regates", "base nàutica"],
    },
    {
        id: "OPP-002",
        name: "Ana López",
        email: "ana.lopez@example.com",
        phone: "+34 699 888 777",
        stage: "proposal",
        source: "Web",
        estimatedValue: 3200,
        probability: 75,
        notes: "Quiere utilizar gimnasio y participar en actividades. Tiene catamarán pequeño.",
        createdDate: "2024-01-05",
        lastContactDate: "2024-01-22",
        expectedCloseDate: "2024-02-01",
        interests: ["gimnàs", "ioga", "base nàutica"],
    },
    {
        id: "OPP-003",
        name: "Thomas Anderson",
        email: "t.anderson@example.com",
        phone: "+1 555 123 456",
        stage: "negotiation",
        source: "Feria náutica",
        estimatedValue: 12000,
        probability: 85,
        notes: "Propietario de superyacht. Interesado en amarre premium con servicios completos.",
        createdDate: "2023-12-15",
        lastContactDate: "2024-01-24",
        expectedCloseDate: "2024-02-05",
        interests: ["regates"],
    },
    {
        id: "OPP-004",
        name: "Laura Sánchez",
        email: "laura.s@example.com",
        phone: "+34 611 222 444",
        stage: "contact",
        source: "Llamada telefónica",
        estimatedValue: 2800,
        probability: 30,
        notes: "Primera llamada. Preguntando por precios y disponibilidad.",
        createdDate: "2024-01-23",
        lastContactDate: "2024-01-23",
        expectedCloseDate: "2024-03-01",
        interests: ["paddlesurf", "kitesurf"],
    },
    {
        id: "OPP-005",
        name: "David Chen",
        email: "d.chen@example.com",
        phone: "+34 677 888 999",
        stage: "won",
        source: "Recomendación",
        estimatedValue: 5500,
        probability: 100,
        notes: "¡Convertido en socio! Firma completada.",
        createdDate: "2024-01-01",
        lastContactDate: "2024-01-18",
        expectedCloseDate: "2024-01-18",
        interests: ["pescadors", "base nàutica"],
    },
    {
        id: "OPP-006",
        name: "Sophie Dubois",
        email: "sophie.d@example.com",
        phone: "+33 6 12 34 56 78",
        stage: "lost",
        source: "Email",
        estimatedValue: 3500,
        probability: 0,
        notes: "Decidió unirse a otro club más cercano a su domicilio.",
        createdDate: "2023-12-20",
        lastContactDate: "2024-01-15",
        expectedCloseDate: "2024-01-31",
        interests: ["regates"],
    },
]

// Analytics
export const OPPORTUNITY_STATS = {
    total: MOCK_OPPORTUNITIES.length,
    active: MOCK_OPPORTUNITIES.filter((o) => !["won", "lost"].includes(o.stage)).length,
    won: MOCK_OPPORTUNITIES.filter((o) => o.stage === "won").length,
    lost: MOCK_OPPORTUNITIES.filter((o) => o.stage === "lost").length,
    totalValue: MOCK_OPPORTUNITIES.reduce((sum, o) => sum + o.estimatedValue, 0),
    expectedValue: MOCK_OPPORTUNITIES.filter((o) => !["won", "lost"].includes(o.stage)).reduce(
        (sum, o) => sum + o.estimatedValue * (o.probability / 100),
        0
    ),
    conversionRate:
        (MOCK_OPPORTUNITIES.filter((o) => o.stage === "won").length /
            MOCK_OPPORTUNITIES.filter((o) => ["won", "lost"].includes(o.stage)).length) *
        100,
}
