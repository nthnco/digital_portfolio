import styles from '../styles/SectionHeader.module.css';

function SectionHeader({ number, title }) {
  return (
    <h2 className={styles.header}>
      <span className={styles.number}>{number}</span>
      <span className={styles.separator}> / </span>
      <span className={styles.title}>{title}</span>
    </h2>
  );
}

export default SectionHeader;
