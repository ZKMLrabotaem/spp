import React from 'react';
import styles from './ActionButton.module.css';

const ActionButton = ({ children, onClick, variant = 'default' }) => {
  const buttonClass = `${styles.button} ${styles[variant] || styles.default}`;

  return (
    <button onClick={onClick} className={buttonClass}>
      {children}
    </button>
  );
};

export default ActionButton;
