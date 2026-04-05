import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame1000002895}>
      <div className={styles.frame1000003927}>
        <img
          src="../image/mnju035d-sf66tkv.svg"
          className={styles.flashlightFill}
        />
        <p className={styles.whatSYourAverageQuar}>
          What's your average quarterly electricity bill?
        </p>
      </div>
      <div className={styles.instance}>
        <div className={styles.singleTab}>
          <p className={styles.tab}>Select Range</p>
        </div>
        <p className={styles.tab2}>Upload Bill</p>
      </div>
      <div className={styles.frame1000002997}>
        <p className={styles.under300}>Under $300</p>
        <img
          src="../image/mnju035d-n2jjguz.svg"
          className={styles.flashlightFill}
        />
      </div>
      <div className={styles.frame1000003928}>
        <p className={styles.under300}>$300 - $500</p>
        <img
          src="../image/mnju035d-havt3fo.svg"
          className={styles.flashlightFill}
        />
      </div>
      <div className={styles.frame1000003928}>
        <p className={styles.under300}>$500 - $800</p>
        <img
          src="../image/mnju035d-havt3fo.svg"
          className={styles.flashlightFill}
        />
      </div>
      <div className={styles.frame1000003928}>
        <p className={styles.under300}>Over $800</p>
        <img
          src="../image/mnju035d-havt3fo.svg"
          className={styles.flashlightFill}
        />
      </div>
      <div className={styles.frame1000003942}>
        <div className={styles.instance2}>
          <p className={styles.button}>Next</p>
          <img
            src="../image/mnju035d-2vdbus1.svg"
            className={styles.arrowRightLine}
          />
        </div>
        <div className={styles.instance3}>
          <p className={styles.button2}>Skip for now</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
