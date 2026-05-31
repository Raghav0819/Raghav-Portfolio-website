const skillCategories = [
  {
    icon: '⟨/⟩',
    title: 'Languages',
    variant: 'cyan',
    skills: ['Python', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    icon: '🧠',
    title: 'AI / ML Stack',
    variant: 'violet',
    skills: ['LangChain', 'LangGraph', 'CrewAI', 'RAG', 'LLMs'],
  },
  {
    icon: '⚡',
    title: 'Backend / Infra',
    variant: 'cyan',
    skills: ['FastAPI', 'Node.js', 'Docker'],
  },
  {
    icon: '🗄️',
    title: 'Databases',
    variant: 'green',
    skills: ['Firebase', 'MySQL', 'MongoDB', 'Supabase', 'PostgreSQL', 'SQLite'],
  },
  {
    icon: '🔬',
    title: 'Concepts',
    variant: 'violet',
    skills: ['Multi-Agent AI', 'REST APIs', 'OOP', 'DSA'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title reveal">
          Tech <span className="accent">Arsenal</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div className="glass-card skill-category reveal" key={i} id={`skill-cat-${i}`}>
              <div className="skill-category-title">
                <span className="icon">{cat.icon}</span>
                <span className="text">{cat.title}</span>
              </div>
              <div className="skill-pills">
                {cat.skills.map((skill, j) => (
                  <span className={`pill pill-${cat.variant}`} key={j}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
