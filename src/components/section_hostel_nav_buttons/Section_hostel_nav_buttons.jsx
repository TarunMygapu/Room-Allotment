import React, { useState } from 'react';
import styles from './Section_hostel_nav_buttons.module.css';

const SectionHostelNavButtons = ({ onTabChange }) => {
  const [activeTab, setActiveTab] = useState('Section');

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
    if (onTabChange) {
      onTabChange(tabName);
    }
  };

  return (
    <div className={styles.navContainer}>
      <nav className={styles.nav}>
        <ul className={`${styles.navList} ${activeTab === 'Section' ? styles.sectionActive : styles.hostelActive}`}>
          <li className={styles.navItem}>
            <button
              className={`${styles.navButton} ${activeTab === 'Section' ? styles.active : ''}`}
              onClick={() => handleTabClick('Section')}
            >
              Section
            </button>
          </li>
          <li className={styles.navItem}>
            <button
              className={`${styles.navButton} ${activeTab === 'Hostel' ? styles.active : ''}`}
              onClick={() => handleTabClick('Hostel')}
            >
              Hostel
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default SectionHostelNavButtons;
