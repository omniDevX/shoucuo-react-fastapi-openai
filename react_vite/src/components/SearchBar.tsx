import { useState } from 'react'

interface Props {
    onSearch: (query: string) => void
}

export default function SearchBar({ onSearch }: Props) {
    const [query, setQuery] = useState('')

    return (
        <div className="searchbar">
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
            />
            <button onClick={() => onSearch(query)}>Search</button>
        </div>
    )
}