import SectionHeader from './SectionHeader';
import styles from '../styles/Interests.module.css';

function Interests() {
  const interests = [
    {
      icon: '⛰',
      title: 'Climbing',
      description: 'Living in Colorado, the rock is right there. Progress is measurable and earned — same way it is in the gym.',
      tag: 'Colorado'
    },
    {
      icon: '🥾',
      title: 'Hiking',
      description: 'After knee rehab following my tibia surgery, getting back on trails means a lot. Just you, the terrain, and the climb ahead.',
      tag: 'Post-surgery comeback'
    },
    {
      icon: '✈',
      title: 'Travel',
      description: 'Traveling forces you out of routine and into situations where you have to adapt quickly — something I carry into engineering.',
      tag: 'Denver → Honolulu'
    },
    {
      icon: '🎵',
      title: 'Music Production',
      description: 'FL Studio, EDM. Skrillex, Martin Garrix, Fred Again. Building a track is just another system — layers, feedback loops, iteration.',
      tag: 'FL Studio'
    },
    {
      icon: '🥊',
      title: 'MMA',
      description: 'Train consistently, follow the sport closely. MMA is honest — you can\'t fake results. Accountability I bring to everything I build.',
      tag: 'Training + Watching'
    },
    {
      icon: '📖',
      title: 'Philosophy',
      description: 'Stoicism, Absurdism, Nietzsche, Camus. Not separate from my engineering identity — how I approach hard problems with patience and clarity.',
      tag: 'Stoicism · Camus'
    }
  ];

  return (
    <section id="interests" className={styles.interests}>
      <div className="section-container">
        <SectionHeader number="03" title="Beyond the Code" />

        <div className={styles.grid}>
          {interests.map((interest, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{interest.icon}</div>
              <h3 className={styles.title}>{interest.title}</h3>
              <p className={styles.description}>{interest.description}</p>
              <div className={styles.tag}>{interest.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Interests;
