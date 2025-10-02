import React from 'react';
import styles from './FormButton.module.css';

const FormButton = ({ children, type = 'submit', onClick }) => {
  return (
    <button type={type} onClick={onClick} className={styles.button}>
      {children}
    </button>
  );
};

export default FormButton;
