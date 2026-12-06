import type { Item } from '../types/item'
import { config } from '@/src/config';


export async function searchItems(query: string): Promise<Item[]> {
    const res = await fetch(
        `${config.api.fastapiUrl}/search?q=${encodeURIComponent(query)}`
    )

    if (!res.ok) {throw new Error(`API error: ${res.status}`)}

    const data = await res.json()
    return data.products
}