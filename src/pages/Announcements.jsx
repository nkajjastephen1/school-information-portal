import { useState } from 'react'
import { announcements, announcementCategories } from '../data/announcements.js'
import AnnouncementCard from '../components/AnnouncementCard.jsx'

function Announcements() {
  const [category, setCategory] = useState('All')
  const filtered = category === 'All' ? announcements : announcements.filter((a) => a.category === category)
  return (
    <section className="page container">
      <h1>Announcements</h1>
      <div className="filters">
        {announcementCategories.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} className={category === c ? 'btn active' : 'btn secondary'} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {filtered.map((a) => <AnnouncementCard key={a.id} announcement={a} />)}
      </div>
    </section>
  )
}

export default Announcements
