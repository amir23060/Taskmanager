import React, { useState } from "react";

export function EditTask({ initialTask, onClose, onSave }) {
  const [task, setTask] = useState({
    taskName: initialTask?.taskName || "",
    category: initialTask?.category || "",
    description: initialTask?.description || "",
    ongoing: initialTask?.ongoing || false,
    completed: initialTask?.completed || false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setTask((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8090/api/task/${initialTask._id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(task),
        }
      );

      const data = await res.json();
      console.log("Task updated:", data);
      onClose();
      onSave(data);
    } catch (error) {
      console.error("Something went wrong", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="edit-form">
        <div>
          <label>Task Name</label>
          <input
            type="text"
            name="taskName"
            value={task.taskName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Category</label>
          <input
            type="text"
            name="category"
            value={task.category}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="description"
            value={task.description}
            onChange={handleChange}
          />
        </div>

        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="ongoing"
              checked={task.ongoing}
              onChange={handleCheckboxChange}
            />
            Ongoing
          </label>

          <label>
            <input
              type="checkbox"
              name="completed"
              checked={task.completed}
              onChange={handleCheckboxChange}
            />
            Completed
          </label>
        </div>

        <div className="flex gap-2">
          <button type="submit">Save Changes</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
