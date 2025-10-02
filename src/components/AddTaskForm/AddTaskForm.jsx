import React from "react";
import useAddTask from "../../hooks/useAddTask";
import styles from "./AddTaskForm.module.css";
import FormInput from "../FormInput/FormInput";
const AddTaskForm = ({ onAddTask }) => {
  const {
    name,
    description,
    assignee,
    setName,
    setDescription,
    setAssignee,
    handleSubmit,
  } = useAddTask(onAddTask);

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.title}>Добавить новую задачу</h3>

      <FormInput
        placeholder="Название задачи"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <FormInput
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <FormInput
        placeholder="Исполнитель"
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
      />

      <button type="submit" className={styles.button}>
        Добавить
      </button>
    </form>
  );
};

export default AddTaskForm;
