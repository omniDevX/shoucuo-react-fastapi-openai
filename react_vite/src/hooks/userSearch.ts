import { useState } from 'react'
import { searchItems } from '../api/search'
import type { Item } from '../types/item'

export default function useSearch() {
    const [results, setResults] = useState<Item[]>([])
    const [loading, setLoading] = useState(false)

    async function search(query: string) {
        setLoading(true)
        setResults(await searchItems(query))
        setLoading(false)
    }

    return { results, loading, search }
}