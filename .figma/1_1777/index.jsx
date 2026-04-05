import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame1000002895}>
      <div className={styles.frame1000003927}>
        <img
          src="../image/mnju09cf-8e5lh7e.svg"
          className={styles.flashlightFill}
        />
        <p className={styles.whatSYourAverageQuar}>
          What's your average quarterly electricity bill?
        </p>
      </div>
      <div className={styles.instance}>
        <p className={styles.tab}>Select Range</p>
        <div className={styles.singleTab}>
          <p className={styles.tab2}>Upload Bill</p>
        </div>
      </div>
      <div className={styles.frame1000003634}>
        <img
          src="../image/mnju09cf-p1yw1cs.svg"
          className={styles.uploadCloud2Line}
        />
        <div className={styles.frame1000003931}>
          <p className={styles.clickToUploadOrDragD}>
            Click to upload or drag & drop
          </p>
          <p className={styles.pDfjpgpngMax10Mb}>PDF, JPG, PNG (Max 10MB)</p>
        </div>
      </div>
      <div className={styles.frame1000003942}>
        <div className={styles.instance2}>
          <p className={styles.button}>Next</p>
          <img
            src="../image/mnju09cf-1rslw2z.svg"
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
