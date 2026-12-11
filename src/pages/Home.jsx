import { Link } from 'react-router-dom'
import { announcements } from '../data/announcements.js'
import { resources } from '../data/resources.js'
import AnnouncementCard from '../components/AnnouncementCard.jsx'
import ResourceCard from '../components/ResourceCard.jsx'

function Home() {
  const recent = announcements.slice(0, 3)
  const featured = resources.slice(0, 3)
  return (
    <section className="page">
      <div className="hero">
        <div className="container">
          <h1>School Information and Resource Portal</h1>
          <p>Empowering students, staff and the community with information and educational resources.</p>
          <Link to="/resources" className="btn">Explore Resources</Link>
        </div>
      </div>
      <div className="container">
        <h2>Recent Announcements</h2>
        <div className="grid">
          {recent.map((a) => <AnnouncementCard key={a.id} announcement={a} />)}
        </div>
        <h2>Featured Resources</h2>
        <div className="grid">
          {featured.map((r) => <ResourceCard key={r.id} resource={r} />)}
        </div>
      </div>
    </section>
  )
}

export default Home
