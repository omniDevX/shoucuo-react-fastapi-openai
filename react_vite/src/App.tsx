import './css/App.css'

import { useFormState } from 'src/hooks/useSearch'
import {SearchBar} from '@/src/components/SearchBar'
import { ResultList } from '@/src/components/ResultList'


function App() {
    const { results, loading, search } = useFormState()

    return (
        <div className="layout">
            <aside className="sidebar">Sidebar</aside>
            <div className="right">
                <header className="topbar">Top area</header>
                <main className="main">
                    <SearchBar onSearch={search} />
                    <ResultList items={results} loading={loading} />
                </main>
            </div>
        </div>
    )
}

export default App
