import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.css";

const getNavLinkClassName = ({ isActive }) => {
  let className = styles.link;
  if (isActive) {
    className += ` ${styles.activeLink}`;
  }

  return className;
};

const Navigation = () => {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>ProjectFlow</div>
      <NavLink to="/projects" className={getNavLinkClassName}>
        Проекты
      </NavLink>
      <NavLink to="/profile" className={getNavLinkClassName}>
        Профиль
      </NavLink>
    </nav>
  );
};

export default Navigation;
