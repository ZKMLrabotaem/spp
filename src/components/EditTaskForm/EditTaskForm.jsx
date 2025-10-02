import React from "react";
import useEditTaskForm from "../../hooks/useEditTaskForm";
import FormInput from "../FormInput/FormInput";
import FormButton from "../FormButton/FormButton";
import styles from "./EditTaskForm.module.css";

const STATUS_OPTIONS = [
  { value: "ToDo", label: "К выполнению" },
  { value: "In Progress", label: "В процессе" },
  { value: "Done", label: "Готово" },
];

const EditTaskForm = ({ task, onSave, onCancel }) => {
  const {
    name,
    description,
    assignee,
    status,
    setName,
    setDescription,
    setAssignee,
    setStatus,
    handleSubmit,
  } = useEditTaskForm(task, onSave);

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.title}>Редактирование задачи</h3>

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

      <div className={styles.inputGroup}>
        <label className={styles.label}>Статус:</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={styles.select}
        >
          {STATUS_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.buttonGroup}>
        <FormButton type="submit">Сохранить</FormButton>
        <FormButton type="button" onClick={onCancel} className={styles.cancelButton}>
          Отмена
        </FormButton>
      </div>
    </form>
  );
};

export default EditTaskForm;
