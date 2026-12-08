import axios from "axios"
import type { Item, ItemInput, ListResponse, SingleResponse } from "./types"

export const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:1337"
const API_TOKEN = import.meta.env.VITE_API_TOKEN

const http = axios.create({
    baseURL: `${API_URL}/api`,
    headers: API_TOKEN ? { Authorization: `Bearer ${API_TOKEN}` } : {},
})

export async function getItems(): Promise<Item[]> {
    const { data } = await http.get<ListResponse<Item>>("/items", {
        params: { populate: "image", sort: "createdAt:desc" },
    })
    return data.data
}

export async function createItem(input: ItemInput): Promise<Item> {
    const { data } = await http.post<SingleResponse<Item>>("/items", { data: input })
    return data.data
}

export async function deleteItem(documentId: string): Promise<void> {
    await http.delete(`/items/${documentId}`)
}

export function imageSrc(url: string): string {
    return url.startsWith("http") ? url : `${API_URL}${url}`
}

export function errorMessage(e: unknown): string {
    if (axios.isAxiosError(e)) {
        if (e.response) {
            const serverMessage = (e.response.data as { error?: { message?: string } } | undefined)?.error?.message
            return `${e.response.status}: ${serverMessage ?? e.message}`
        }
        return "нет связи с сервером"
    }
    return e instanceof Error ? e.message : "неизвестная ошибка"
}
