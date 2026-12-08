import { useEffect, useState } from "react"
import { createItem, deleteItem, errorMessage, getItems } from "./api"
import { EntityCard } from "./components/EntityCard"
import { EntityForm } from "./components/EntityForm"
import type { Item, ItemInput } from "./types"
import "./App.css"

export default function App() {
    const [items, setItems] = useState<Item[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let cancelled = false

        getItems()
            .then((list) => {
                if (!cancelled) setItems(list)
            })
            .catch((e: unknown) => {
                if (!cancelled) setError(errorMessage(e))
            })
            .finally(() => {
                if (!cancelled) setLoading(false)
            })

        return () => {
            cancelled = true
        }
    }, [])

    async function handleAdd(input: ItemInput): Promise<boolean> {
        try {
            const created = await createItem(input)
            setItems((prev) => [created, ...prev])
            setError(null)
            return true
        } catch (e) {
            setError(errorMessage(e))
            return false
        }
    }

    async function handleDelete(documentId: string) {
        try {
            await deleteItem(documentId)
            setItems((prev) => prev.filter((item) => item.documentId !== documentId))
            setError(null)
        } catch (e) {
            setError(errorMessage(e))
        }
    }

    return (
        <div className="layout">
            <header className="top">
                <h1>Мои сущности</h1>
                <span className="pill">Количество: {items.length}</span>
            </header>

            <EntityForm onAdd={handleAdd} />

            <main>
                {error && <p className="error">Ошибка: {error}</p>}
                {loading && <p className="hint">Загрузка…</p>}
                {!loading && !error && items.length === 0 && <p className="hint">Добавьте сущность</p>}

                <div className="grid">
                    {items.map((item) => (
                        <EntityCard key={item.documentId} item={item} onDelete={handleDelete} />
                    ))}
                </div>
            </main>
        </div>
    )
}
