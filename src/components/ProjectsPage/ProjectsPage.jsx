import React from "react";
import { Link } from "react-router-dom";
import useProjectsLogic from "../../hooks/useProjectsLogic";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import FormInput from "../../components/FormInput/FormInput";
import FormButton from "../../components/FormButton/FormButton";
import styles from "./ProjectsPage.module.css";

const ProjectsPage = () => {
  const {
    projects,
    newProjectName,
    setNewProjectName,
    handleAddProject,
  } = useProjectsLogic();

  return (
    <div className={styles.page}>
      <h1>Проекты</h1>

      <form onSubmit={handleAddProject} className={styles.form}>
        <FormInput
          type="text"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          placeholder="Название нового проекта"
        />
        <FormButton type="submit">
          Создать проект
        </FormButton>
      </form>

      <div className={styles.list}>
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className={styles.projectLink}
          >
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
