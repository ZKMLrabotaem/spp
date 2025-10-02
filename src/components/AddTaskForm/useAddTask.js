import { useState } from "react";
import { generateUniqueId } from "../utils/idGenerator";

const useAddTask = (onAddTask) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !assignee.trim()) {
      alert("Название и исполнитель — обязательные поля.");
      return;
    }

    const newTask = {
      id: generateUniqueId(),
      name,
      description,
      assignee,
      status: "ToDo",
    };

    onAddTask(newTask);

    setName("");
    setDescription("");
    setAssignee("");
  };

  return {
    name,
    description,
    assignee,
    setName,
    setDescription,
    setAssignee,
    handleSubmit,
  };
};

export default useAddTask;
