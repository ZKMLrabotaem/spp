import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useProjects } from "../store/ProjectsContext";

const useProjectDetail = () => {
  const { projectId } = useParams();
  const { projects, dispatch } = useProjects();
  const [editingTask, setEditingTask] = useState(null);

  const project = projects.find((p) => p.id === projectId);

  const handleAddTask = (taskData) => {
    dispatch({ type: "ADD_TASK", payload: { projectId, taskData } });
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Вы уверены, что хотите удалить эту задачу?")) {
      dispatch({ type: "DELETE_TASK", payload: { projectId, taskId } });
    }
  };

  const handleSaveChanges = (updatedTask) => {
    dispatch({ type: "UPDATE_TASK", payload: { projectId, updatedTask } });
    setEditingTask(null);
  };

  const tasksByStatus = useMemo(() => {
    if (!project) return { todo: [], inProgress: [], done: [] };

    return {
      todo: project.tasks.filter((t) => t.status === "ToDo"),
      inProgress: project.tasks.filter((t) => t.status === "In Progress"),
      done: project.tasks.filter((t) => t.status === "Done"),
    };
  }, [project]);

  return {
    project,
    tasksByStatus,
    editingTask,
    setEditingTask,
    handleAddTask,
    handleDeleteTask,
    handleSaveChanges,
  };
};

export default useProjectDetail;
