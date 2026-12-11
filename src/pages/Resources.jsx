import { useState } from 'react'
import { resources, resourceCategories } from '../data/resources.js'
import ResourceCard from '../components/ResourceCard.jsx'

function Resources() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = resources.filter((resource) => {
    const matchesCategory = category === 'All' || resource.category === category
    const searchText = `${resource.title} ${resource.description} ${resource.category}`.toLowerCase()
    return matchesCategory && searchText.includes(query.trim().toLowerCase())
  })
  return (
    <section className="page container">
      <h1>Educational Resources</h1>
      <label className="search-field">
        <span>Search resources</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try mathematics or science" />
      </label>
      <div className="filters">
        {resourceCategories.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} className={category === c ? 'btn active' : 'btn secondary'} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="grid" aria-live="polite">
        {filtered.map((r) => <ResourceCard key={r.id} resource={r} />)}
      </div>
      {filtered.length === 0 && <p className="empty-state">No resources match that search. Try another title or category.</p>}
    </section>
  )
}

export default Resources
