export interface StrapiImage {
    id: number
    url: string
    alternativeText?: string | null
}

export interface Item {
    id: number
    documentId: string
    title: string
    description: string | null
    image?: StrapiImage | null
    badge: string | null
    price: number | null
    inStock: boolean
    isPopular: boolean
}

export interface ItemInput {
    title: string
    description: string
    badge: string
    price?: number
    inStock: boolean
    isPopular: boolean
}

export interface ListResponse<T> {
    data: T[]
}

export interface SingleResponse<T> {
    data: T
}
