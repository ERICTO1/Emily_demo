import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.instance}>
      <div className={styles.singleTab}>
        <p className={styles.tab}>Rebate Maximiser</p>
      </div>
      <p className={styles.tab2}>High Performer</p>
      <p className={styles.tab2}>Smart Starter</p>
    </div>
  );
}

export default Component;
