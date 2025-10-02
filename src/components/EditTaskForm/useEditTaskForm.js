import { useState } from "react";

const useEditTaskForm = (initialTask, onSave) => {
  const [name, setName] = useState(initialTask.name);
  const [description, setDescription] = useState(initialTask.description);
  const [assignee, setAssignee] = useState(initialTask.assignee);
  const [status, setStatus] = useState(initialTask.status);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Название задачи не может быть пустым.");
      return;
    }

    onSave({
      ...initialTask,
      name: name.trim(),
      description: description.trim(),
      assignee: assignee.trim(),
      status
    });
  };

  return {
    name,
    description,
    assignee,
    status,
    setName,
    setDescription,
    setAssignee,
    setStatus,
    handleSubmit,
  };
};

export default useEditTaskForm;
