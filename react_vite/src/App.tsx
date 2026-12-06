import './css/App.css'

import useSearch from '@/src/hooks/userSearch'
import SearchBar from '@/src/components/SearchBar'
import ResultList from '@/src/components/ResultList'


function App() {
    const { results, loading, search } = useSearch()

    return (
        <div className="layout">
            <aside className="sidebar">Sidebar</aside>
            <div className="right">
                <header className="topbar">
                    <SearchBar onSearch={search} />
                </header>
                <main className="main">
                    <ResultList items={results} loading={loading} />
                </main>
            </div>
        </div>
    )
}

export default App
