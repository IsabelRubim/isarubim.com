import React from 'react';
import Link from 'next/link';
import styles from './style.module.scss';

const BackButton = ({ label = 'Voltar', path }) => {
  return (
    <div className={styles.toBack}>
      <Link href={path || '/'}>
        ← {label}
      </Link>
    </div>
  );
};

export default BackButton;
