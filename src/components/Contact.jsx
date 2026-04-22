import { useState } from 'react';
import SectionHeader from './SectionHeader';
import styles from '../styles/Contact.module.css';

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('nathanreso99@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className="section-container">
        <SectionHeader number="04" title="Contact" />

        <div className={styles.cards}>
          <a
            href="https://linkedin.com/in/nathanandrewso"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
          >
            <div className={styles.platform}>LinkedIn</div>
            <div className={styles.handle}>nathanandrewso</div>
            <div className={styles.arrow}>→ open profile</div>
          </a>

          <a
            href="https://github.com/Nthnco"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
          >
            <div className={styles.platform}>GitHub</div>
            <div className={styles.handle}>Nthnco</div>
            <div className={styles.arrow}>→ view repos</div>
          </a>
        </div>

        <div className={styles.emailCard}>
          <div className={styles.emailLabel}>Direct email</div>
          <div className={styles.emailAddress}>nathanreso99@gmail.com</div>
          <button className={styles.copyBtn} onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
