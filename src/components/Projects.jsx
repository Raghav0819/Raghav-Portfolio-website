const projects = [
  {
    name: 'COGNITION: MeetingOS',
    tags: ['CrewAI', 'FastAPI', 'React', 'Chrome Extension'],
    description:
      '6-agent AI pipeline converting Google Meet transcripts into actionable tasks in <60 seconds',
    badges: ['6 Agents', 'Role-Based Dashboard', 'Real-Time Audit Trail'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Raghav0819/cognition-meetingos' },
    ],
    period: 'Jan 2026 – Apr 2026',
  },
  {
    name: 'Indian Legal AI Assistant',
    tags: ['RAG', 'LLMs', 'Firebase'],
    description:
      'Multilingual legal assistant with citation-backed answers across 2,000+ legal sections',
    badges: ['Hindi + English', '10,000+ Chunks', 'Agentic Hybrid RAG'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Raghav0819/legal-ai-backend' },
    ],
    period: 'Mar 2026 – May 2026',
  },
  {
    name: 'AskSQL',
    tags: ['Gemini API', 'CrewAI', 'NLP', 'Mermaid.js'],
    description:
      'Natural language to SQL interface with ~90% query accuracy and live ER diagram generation',
    badges: ['CRUD Support', 'ER Diagrams', '~90% Accuracy'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Raghav0819/ASKSQL' },
    ],
    period: 'Feb 2025 – May 2025',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title reveal">
          Featured <span className="accent">Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="glass-card project-card reveal" key={i} id={`project-${i}`}>
              <div className="project-glow-bar" />
              <div className="project-card-inner">
                <div className="project-card-header">
                  <div>
                    <div className="project-name">{project.name}</div>
                    <div className="project-subtitle">{project.period}</div>
                  </div>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag, j) => (
                    <span className="project-tag" key={j}>{tag}</span>
                  ))}
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-badges">
                  {project.badges.map((badge, j) => (
                    <span className="project-badge" key={j}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.links.map((link, j) => (
                    <a href={link.url} className="project-link" key={j} target="_blank" rel="noopener noreferrer">
                      {link.label === 'GitHub' && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                        </svg>
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
