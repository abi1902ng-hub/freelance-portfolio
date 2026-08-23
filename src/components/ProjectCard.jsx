import "./ProjectCard.css";

export default function ProjectCard({ index, title, description, tags, link, image }) {
  const CardInner = (
    <>
      <div className="project-media">
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <div className="project-media-placeholder" />
        )}
        <span className="project-index">{String(index).padStart(2, "0")}</span>
      </div>
      <div className="project-body">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        {tags?.length > 0 && (
          <div className="project-tags">
            {tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        {link && (
          <span className="project-link">
            View Project
            <ArrowIcon />
          </span>
        )}
      </div>
    </>
  );

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card project-card-link"
      >
        {CardInner}
      </a>
    );
  }

  return <div className="project-card">{CardInner}</div>;
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
