import type { Item } from '../types/item'

export async function searchItems(query: string): Promise<Item[]> {
    const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`)
    const data = await res.json()
    return data.products
}