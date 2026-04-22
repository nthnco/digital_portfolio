import styles from '../styles/Hero.module.css';
import TerminalWidget from './TerminalWidget';

function Hero() {
  const handleDownloadResume = () => {
    window.open('/Resume_2_0.pdf', '_blank');
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className={styles.hero}>
      <div className={styles.cornerTopLeft}></div>
      <div className={styles.cornerBottomRight}></div>

      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <div className={styles.initLabel}>
            <span className={styles.initLine}></span>
            <span className={styles.initText}>init portfolio.exe</span>
          </div>

          <h1 className={styles.name}>
            <span className={styles.nameFirst}>Nathan</span>
            <span className={styles.nameLast}>So.</span>
          </h1>

          <p className={styles.subtitle}>
            <span className={styles.highlight}>ML Engineer</span> · Full-Stack Developer · CU Boulder <span className={styles.highlight}>'26</span>
          </p>

          <div className={styles.bio}>
            <p>
              CS senior focused on machine learning and software engineering. I build systems that think, learn,
              and adapt — from production ML pipelines at Ibotta to full-stack apps and recommendation engines.
              The gap between a model that works in a notebook and one that works at scale is exactly where real
              engineers live.
            </p>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statValue}>2+</div>
              <div className={styles.statLabel}>Years ML Eng</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>∞</div>
              <div className={styles.statLabel}>Ibotta Award</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>4+</div>
              <div className={styles.statLabel}>Projects Shipped</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>May '26</div>
              <div className={styles.statLabel}>Graduating</div>
            </div>
          </div>

          <div className={styles.ctas}>
            <button className={styles.btnPrimary} onClick={scrollToProjects}>
              View Projects
            </button>
            <button className={styles.btnGhost} onClick={handleDownloadResume}>
              Download Resume
            </button>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <TerminalWidget />
        </div>
      </div>
    </section>
  );
}

export default Hero;
