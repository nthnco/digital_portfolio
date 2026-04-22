import SectionHeader from './SectionHeader';
import styles from '../styles/Projects.module.css';

function Projects() {
  const projects = [
    {
      title: 'Campaign Budget Anomaly Detection',
      badge: 'SkyNet Award',
      description: 'ML forecasting pipeline with Prophet, Spark, Databricks to predict campaign underspend at Ibotta',
      stat: '$1.75M+',
      statLabel: 'Annual budget waste prevented',
      tags: ['Python', 'Prophet', 'Spark', 'Databricks', 'Datadog']
    },
    {
      title: 'MMA Fight Predictor',
      description: 'UFC outcome classifier — scraped 5,000+ fight records, engineered reach differential + striking ratio features',
      stat: '71%',
      statLabel: 'Accuracy vs 65% Vegas baseline',
      tags: ['Python', 'XGBoost', 'Scikit-Learn', 'Flask', 'TypeScript']
    },
    {
      title: 'Docusort',
      description: 'Web app for Heritage Square Foundation, 500+ files auto-classified via OpenAI API, Firebase + Google Drive integration',
      stat: '500+',
      statLabel: 'Files auto-classified',
      tags: ['React', 'Flask', 'OpenAI', 'Firebase', 'Google OAuth']
    },
    {
      title: 'BarCrawl',
      description: 'React Native social bar-crawling app with real-time GPS tracking, group crawl features, Google OAuth, Supabase backend',
      stat: 'RN',
      statLabel: 'React Native + Expo',
      tags: ['React Native', 'Expo', 'Supabase', 'Google OAuth']
    },
    {
      title: 'TuneTailor',
      description: 'Personalized Spotify recommendation engine using content-based filtering and KNN on audio features',
      stat: 'KNN',
      statLabel: 'Content-based filtering',
      tags: ['Python', 'Scikit-Learn', 'Spotify API', 'KNN']
    }
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className="section-container">
        <SectionHeader number="02" title="Projects" />

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              {project.badge && (
                <div className={styles.badge}>{project.badge}</div>
              )}
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>

              <div className={styles.statBox}>
                <div className={styles.statValue}>{project.stat}</div>
                <div className={styles.statLabel}>{project.statLabel}</div>
              </div>

              <div className={styles.tags}>
                {project.tags.map((tag, i) => (
                  <span key={i} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
