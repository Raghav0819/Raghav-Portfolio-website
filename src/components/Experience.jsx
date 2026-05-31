export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="accent">Experience</span>
        </h2>

        <div className="timeline reveal">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="glass-card timeline-card">
              <div className="timeline-header">
                <div>
                  <div className="timeline-company">EdataPoint</div>
                  <div className="timeline-role">AI/ML Intern</div>
                </div>
                <div className="timeline-date">Jun 2025 – Sep 2025</div>
              </div>
              <ul className="timeline-details">
                <li>
                  Spearheaded <strong style={{ color: 'var(--cyan-primary)' }}>Explorer PM</strong> — an AI-driven finance advisor using Gemini AI, Streamlit, and Plotly, generating personalized insights, risk scores, and 1-3-10 year financial forecasts.
                </li>
                <li>
                  Trained <strong style={{ color: 'var(--cyan-primary)' }}>3 ensemble ML models</strong> (Random Forest, XGBoost, Logistic Regression) achieving <strong style={{ color: 'var(--matrix-green)' }}>85%+ accuracy</strong> and integrated Firebase Auth/Firestore for secure cloud-based user data storage.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
