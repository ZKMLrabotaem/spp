import React from 'react';
import styles from './FormInput.module.css';

const FormInput = ({ type = 'text', placeholder, value, onChange, label }) => {
  return (
    <div className={styles.inputGroup}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input}
      />
    </div>
  );
};

export default FormInput;
