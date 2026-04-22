import { useState } from 'react';
import styles from '../styles/Nav.module.css';

function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <div className={styles.logo}>~/nathan-so</div>

        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`${styles.navLinks} ${mobileOpen ? styles.mobileOpen : ''}`}>
          <button onClick={() => scrollToSection('about')}>about</button>
          <button onClick={() => scrollToSection('projects')}>projects</button>
          <button onClick={() => scrollToSection('contact')}>contact</button>

          <div className={styles.status}>
            <span className={styles.dot}></span>
            <span className={styles.statusText}>available for roles</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
