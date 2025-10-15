import React from 'react';
import styles from './Connector.module.css';

const Connector = () => {
  return (
    <div className={styles.connector}>
      <div className={styles.topTriangle}></div>
      <div className={styles.dashedLine}></div>
      <div className={styles.bottomTriangle}></div>
    </div>
  );
};

export default Connector;
