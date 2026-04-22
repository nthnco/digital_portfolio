import SectionHeader from './SectionHeader';
import styles from '../styles/Resume.module.css';

function Resume() {
  const handleDownload = () => {
    // User can add their resume PDF to public folder
    window.open('/Resume_2_0.pdf', '_blank');
  };

  const languages = ['Python', 'C', 'C++', 'SQL', 'JavaScript', 'TypeScript', 'Scala'];
  const mlDataScience = ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'XGBoost', 'Hugging Face', 'Prophet', 'Pandas', 'NumPy'];
  const infrastructure = ['AWS SageMaker', 'Apache Spark', 'Databricks', 'Airflow', 'Docker', 'Supabase', 'Firebase'];
  const web = ['React', 'React Native', 'Flask', 'FastAPI', 'Express.js'];

  return (
    <section id="resume" className={styles.resume}>
      <div className="section-container">
        <SectionHeader number="05" title="Resume" />

        <button className={styles.downloadBtn} onClick={handleDownload}>
          ↓ Download PDF
        </button>

        <div className={styles.content}>
          {/* Education */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Education</h3>
            <div className={styles.item}>
              <div className={styles.itemHeader}>
                <div>
                  <div className={styles.itemTitle}>University of Colorado at Boulder</div>
                  <div className={styles.itemSubtitle}>B.S. Computer Science</div>
                </div>
                <div className={styles.itemDate}>Aug 2022 – May 2026</div>
              </div>
              <div className={styles.chips}>
                <span>Computer Vision</span>
                <span>Machine Learning</span>
                <span>Intro to AI</span>
                <span>Software Engineering Project</span>
                <span>Principles of Programming Languages</span>
                <span>Operating Systems</span>
                <span>Database Systems</span>
                <span>Data Science</span>
                <span>Algorithms</span>
                <span>Data Structures</span>
                <span>Computer Systems</span>
                <span>Software & Web Development</span>
                <span>Linear Algebra</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Experience</h3>
            <div className={styles.item}>
              <div className={styles.itemHeader}>
                <div>
                  <div className={styles.itemTitle}>Ibotta — Denver, CO</div>
                  <div className={styles.itemSubtitle}>Machine Learning Engineer Intern</div>
                </div>
                <div className={styles.itemDate}>Jun 2025 – Aug 2025</div>
              </div>
              <ul className={styles.bulletList}>
                <li>Rebuilt legacy Airflow data sensor — improved DAG reliability, reduced task latency 25%</li>
                <li>Migrated UPC suggester from internal orchestrator to Amazon SageMaker endpoints</li>
                <li>Redesigned parameter generation workflow, reducing manual steps by 75%</li>
                <li>Built SageMaker-based tool to automate parameter generation, saving 3 hrs/week</li>
              </ul>
            </div>
          </div>

          {/* Technologies */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Technologies</h3>

            <div className={styles.techGroup}>
              <div className={styles.techLabel}>Languages</div>
              <div className={styles.chips}>
                {languages.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>

            <div className={styles.techGroup}>
              <div className={styles.techLabel}>ML/Data Science</div>
              <div className={styles.chips}>
                {mlDataScience.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>

            <div className={styles.techGroup}>
              <div className={styles.techLabel}>Infrastructure</div>
              <div className={styles.chips}>
                {infrastructure.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>

            <div className={styles.techGroup}>
              <div className={styles.techLabel}>Web</div>
              <div className={styles.chips}>
                {web.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
