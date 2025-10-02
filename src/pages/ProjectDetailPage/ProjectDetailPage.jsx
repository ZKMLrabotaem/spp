import React from "react";
import { Link } from "react-router-dom";
import useProjectDetail from "../../hooks/useProjectDetail";
import KanbanColumn from "../../components/KanbanColumn/KanbanColumn";
import AddTaskForm from "../../components/AddTaskForm/AddTaskForm";
import Modal from "../../components/Modal/Modal";
import EditTaskForm from "../../components/EditTaskForm/EditTaskForm";
import styles from "./ProjectDetailPage.module.css";

const ProjectDetailPage = () => {
  const {
    project,
    tasksByStatus,
    editingTask,
    setEditingTask,
    handleAddTask,
    handleDeleteTask,
    handleSaveChanges,
  } = useProjectDetail();

  if (!project) {
    return (
      <div className={styles.page}>
        <h1>Проект не найден</h1>
        <Link to="/projects">← Все проекты</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/projects" className={styles.backLink}>
        ← Все проекты
      </Link>
      <h1 className={styles.title}>{project.name}</h1>

      <AddTaskForm onAddTask={handleAddTask} />

      <div className={styles.kanbanBoard}>
        <KanbanColumn
          title="К выполнению"
          tasks={tasksByStatus.todo}
          statusColor="#ffc107"
          onEditTask={setEditingTask}
          onDeleteTask={handleDeleteTask}
        />
        <KanbanColumn
          title="В процессе"
          tasks={tasksByStatus.inProgress}
          statusColor="#007bff"
          onEditTask={setEditingTask}
          onDeleteTask={handleDeleteTask}
        />
        <KanbanColumn
          title="Готово"
          tasks={tasksByStatus.done}
          statusColor="#28a745"
          onEditTask={setEditingTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>

      {editingTask && (
        <Modal onClose={() => setEditingTask(null)}>
          <EditTaskForm
            task={editingTask}
            onSave={handleSaveChanges}
            onCancel={() => setEditingTask(null)}
          />
        </Modal>
      )}
    </div>
  );
};

export default ProjectDetailPage;
