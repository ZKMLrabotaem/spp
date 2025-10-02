import React from "react";
import styles from "./ProjectCard.module.css";

const ProjectCard = ({ project }) => {
  const taskCount = project.tasks ? project.tasks.length : 0;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{project.name}</h3>
      <p className={styles.taskCount}>Задач: {taskCount}</p>
    </div>
  );
};

export default ProjectCard;
