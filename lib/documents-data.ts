export type DocumentType =
    | "dni"
    | "passport"
    | "boat_insurance"
    | "navigation_permit"
    | "contract"
    | "sepa"
    | "liability"
    | "photo"
    | "other"

export interface Document {
    id: string
    name: string
    type: DocumentType
    uploadDate: string
    size: number // bytes
    url: string
    ownerId: string // member or boat ID
    ownerType: "member" | "boat"
}

export const DOCUMENT_TYPES: { value: DocumentType; label: string; icon: string }[] = [
    { value: "dni", label: "DNI/Pasaporte", icon: "🆔" },
    { value: "passport", label: "Pasaporte", icon: "🛂" },
    { value: "boat_insurance", label: "Seguro del Barco", icon: "⛵" },
    { value: "navigation_permit", label: "Permiso de Navegación", icon: "📜" },
    { value: "contract", label: "Contrato", icon: "📝" },
    { value: "sepa", label: "SEPA/Domiciliación", icon: "🏦" },
    { value: "liability", label: "Documento de Responsabilidad", icon: "⚖️" },
    { value: "photo", label: "Fotografía", icon: "📸" },
    { value: "other", label: "Otro", icon: "📄" },
]

export const MOCK_DOCUMENTS: Document[] = [
    {
        id: "DOC-001",
        name: "DNI_John_Doe.pdf",
        type: "dni",
        uploadDate: "2024-01-15",
        size: 245000,
        url: "/documents/dni_john_doe.pdf",
        ownerId: "MEM-001",
        ownerType: "member",
    },
    {
        id: "DOC-002",
        name: "Insurance_Sea_Spirit_2024.pdf",
        type: "boat_insurance",
        uploadDate: "2024-01-10",
        size: 512000,
        url: "/documents/insurance_sea_spirit.pdf",
        ownerId: "boat-1",
        ownerType: "boat",
    },
    {
        id: "DOC-003",
        name: "SEPA_Mandate_Sarah_Smith.pdf",
        type: "sepa",
        uploadDate: "2023-12-20",
        size: 128000,
        url: "/documents/sepa_sarah.pdf",
        ownerId: "MEM-002",
        ownerType: "member",
    },
    {
        id: "DOC-004",
        name: "Navigation_Permit_2024.pdf",
        type: "navigation_permit",
        uploadDate: "2024-01-05",
        size: 340000,
        url: "/documents/nav_permit.pdf",
        ownerId: "boat-1",
        ownerType: "boat",
    },
    {
        id: "DOC-005",
        name: "Berth_Contract_Robert_Johnson.pdf",
        type: "contract",
        uploadDate: "2023-11-30",
        size: 680000,
        url: "/documents/contract_robert.pdf",
        ownerId: "MEM-003",
        ownerType: "member",
    },
]

export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

export function getDocumentIcon(type: DocumentType): string {
    return DOCUMENT_TYPES.find((t) => t.value === type)?.icon || "📄"
}
