import { useState } from "react";
import { useProjects } from "../store/ProjectsContext";

const useProjectsLogic = () => {
  const { projects, dispatch } = useProjects();
  const [newProjectName, setNewProjectName] = useState("");

  const handleAddProject = (e) => {
    e.preventDefault();
    const name = newProjectName.trim();

    if (!name) {
      alert("Название проекта не может быть пустым.");
      return;
    }

    dispatch({ type: "ADD_PROJECT", payload: { name } });
    setNewProjectName("");
  };

  return {
    projects,
    newProjectName,
    setNewProjectName,
    handleAddProject,
  };
};

export default useProjectsLogic;
