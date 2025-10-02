// src/components/TaskCard/TaskCard.jsx
import React from "react";
import styles from "./TaskCard.module.css";
import ActionButton from "./ActionButton"; // Выделенный компонент для кнопки

const TaskCard = ({ task, onEdit, onDelete }) => {
  // Класс .card:hover заменит handleMouseEnter/handleMouseLeave
  return (
    <div className={styles.card}>
      <h4 className={styles.title}>{task.name}</h4>
      <p className={styles.description}>{task.description}</p>

      <div className={styles.assignee}>Исполнитель: {task.assignee}</div>

      <div className={styles.actions}>
        <ActionButton onClick={() => onEdit(task)} variant="edit">
          Изменить
        </ActionButton>
        <ActionButton onClick={() => onDelete(task.id)} variant="delete">
          Удалить
        </ActionButton>
      </div>
    </div>
  );
};

export default TaskCard;
