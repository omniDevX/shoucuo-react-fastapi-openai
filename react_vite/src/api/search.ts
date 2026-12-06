import type { Item } from '../types/item'
// import { config } from '@/src/config';


export async function searchItems(query: string): Promise<Item[]> {
    const res = await fetch(
        `https://shoucuo.fastapicloud.dev/search?q=${encodeURIComponent(query)}`
    )

    if (!res.ok) {throw new Error(`API error: ${res.status}`)}

    const data = await res.json()
    console.log('API response:', data) // Log the entire response for debugging
    return data.products
}