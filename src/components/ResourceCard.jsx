function ResourceCard({ resource }) {
  return (
    <article className="card">
      <span className="badge">{resource.category}</span>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      <p className="filetype">File type: {resource.fileType}</p>
      <a href={resource.link} download className="btn">Download</a>
    </article>
  )
}

export default ResourceCard
