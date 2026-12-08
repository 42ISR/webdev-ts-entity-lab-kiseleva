import { imageSrc } from "../api"
import type { Item } from "../types"

interface Props {
    item: Item
    onDelete: (documentId: string) => void
}

export function EntityCard({ item, onDelete }: Props) {
    const src = item.image ? imageSrc(item.image.url) : null

    return (
        <article className="card">
            <div className="card__cover">
                {src ? <img src={src} alt={item.title} /> : <span>{item.title.charAt(0).toUpperCase()}</span>}
                {item.badge && <b className="card__badge">{item.badge}</b>}
            </div>

            <div className="card__body">
                <h3>{item.title}</h3>

                {item.description && <p className="card__desc">{item.description}</p>}

                <p className="card__meta">В наличии: {item.inStock ? "да" : "нет"}</p>

                {item.isPopular && (
                    <div className="chips">
                        <span className="chip">Популярное</span>
                    </div>
                )}
            </div>

            <footer className="card__footer">
                <strong>{item.price != null ? `${item.price} ₽` : "—"}</strong>
                <button className="link-btn" onClick={() => onDelete(item.documentId)}>
                    Удалить
                </button>
            </footer>
        </article>
    )
}
