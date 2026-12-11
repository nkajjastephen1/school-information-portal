function AnnouncementCard({ announcement }) {
  return (
    <article className="card">
      <span className="badge">{announcement.category}</span>
      <h3>{announcement.title}</h3>
      <p>{announcement.description}</p>
      <time dateTime={announcement.date}>{announcement.date}</time>
    </article>
  )
}

export default AnnouncementCard
