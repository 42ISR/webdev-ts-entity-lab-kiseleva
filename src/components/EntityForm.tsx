import { useState } from "react"
import type { FormEvent } from "react"
import type { ItemInput } from "../types"

interface Props {
    onAdd: (input: ItemInput) => Promise<boolean>
}

export function EntityForm({ onAdd }: Props) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [badge, setBadge] = useState("")
    const [price, setPrice] = useState("")
    const [inStock, setInStock] = useState(true)
    const [isPopular, setIsPopular] = useState(false)
    const [busy, setBusy] = useState(false)

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!title.trim()) return

        setBusy(true)
        const ok = await onAdd({
            title: title.trim(),
            description: description.trim(),
            badge: badge.trim(),
            price: price === "" ? undefined : Number(price),
            inStock,
            isPopular,
        })
        setBusy(false)

        if (ok) {
            setTitle("")
            setDescription("")
            setBadge("")
            setPrice("")
            setInStock(true)
            setIsPopular(false)
        }
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2>Новая сущность</h2>

            <label className="field">
                Название *
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>

            <label className="field">
                Описание
                <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
            </label>

            <label className="field">
                Бейдж
                <input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} placeholder="Хит, Новинка…" />
            </label>

            <label className="field">
                Цена, ₽
                <input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>

            <label className="check">
                <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
                В наличии
            </label>

            <label className="check">
                <input type="checkbox" checked={isPopular} onChange={(e) => setIsPopular(e.target.checked)} />
                Популярное
            </label>

            <button className="btn" type="submit" disabled={busy || !title.trim()}>
                {busy ? "Сохраняю…" : "Добавить"}
            </button>
        </form>
    )
}
