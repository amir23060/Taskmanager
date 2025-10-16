import React, { useState } from "react";

import "./newTask/status.css";
import { IoPencil } from "react-icons/io5";
import { EditTask } from "./editNew";
import { Title } from "../additions/title";
import { Menu } from "../additions/menu";
export function TaskInfo({ tasks, name }) {
  const [editingTask, setEditingTask] = useState(null);
  return (
    <div>
      <Menu />
      <Title name={name} />
      <div className="newTasks">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task._id} className="task-card">
              <div className="task-header">
                <div>
                  <h2>{task.taskName}</h2>
                </div>
                <IoPencil
                  className="edit-icon"
                  onClick={() => setEditingTask(task)}
                />
              </div>

              <div className="task-details">
                <div>
                  <label>Category</label>
                  <h4>{task.category}</h4>
                </div>
                <div>
                  <label>Description</label>
                  <h4>{task.description}</h4>
                </div>
              </div>

              {editingTask?._id === task._id && (
                <EditTask
                  initialTask={editingTask}
                  onClose={() => setEditingTask(null)}
                  onSave={(updatedTask) => {
                    setTasks((prevTasks) =>
                      prevTasks.map((t) =>
                        t._id === updatedTask._id ? updatedTask : t
                      )
                    );
                  }}
                />
              )}
            </div>
          ))
        ) : (
          <h2>No new tasks</h2>
        )}
      </div>
    </div>
  );
}
