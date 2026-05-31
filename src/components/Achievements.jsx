const achievements = [
  {
    icon: '🏆',
    title: 'Patent Secured — EyeConic',
    description:
      'IoT-based assistive wearable for real-time fall detection, emergency response, and smart security.',
  },
  {
    icon: '🥇',
    title: '1st Place — Robothon BMU',
    description:
      'Designed and built an autonomous robocar, winning first place in the Robotics competition at BMU.',
  },
  {
    icon: '🎯',
    title: 'Extended Executive Committee',
    description:
      'Coordinated operations, logistics, and cross-team execution for SciMat Club events — Opensourcery and Surge.',
  },
];

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="accent">Achievements</span>
        </h2>

        <div className="achievements-grid">
          {achievements.map((item, i) => (
            <div className="glass-card achievement-card reveal" key={i} id={`achievement-${i}`}>
              <div className="achievement-icon">{item.icon}</div>
              <div className="achievement-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
