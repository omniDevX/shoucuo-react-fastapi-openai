import type { Item } from '../types/item'

interface Props {
    items: Item[]
    loading: boolean
}

export default function ResultList({ items, loading }: Props) {
    if (loading) return <p>Loading...</p>

    return (
        <ul className="results">
            {items.map((item) => (
                <li key={item.id}>{item.title}</li>
            ))}
        </ul>
    )
}