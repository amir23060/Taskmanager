import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./tasks.css";
import { Title } from "../additions/title";
import { Menu } from "../additions/menu";
import { PopUp } from "../additions/popUp";
export function AddTask() {
  const [taskName, setTaskname] = useState("");
  const [popUp, setPopup] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [ongoing, setOngoing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const categoryList = ["Home", "Sport", "Shopping", "School"];
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const task = { taskName, category, description, ongoing, completed };

    const res = await fetch("http://localhost:8090/api/task", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(task),
    });

    const data = await res.json();
    if (res.ok) {
      setPopup("Task added succesfully!");
    } else {
      setPopup(data.message || "Something went wrong");
    }
  };

  return (
    <>
      <div>
        <Title name={"Add task"} />
        <Menu />
        <div className="formcontainer">
          {" "}
          <form onSubmit={handleSubmit} className="form">
            <div>
              {" "}
              <input
                type="text"
                value={taskName}
                placeholder="Task name"
                onChange={(e) => setTaskname(e.target.value)}
              />
            </div>
            <div>
              {" "}
              <select
                name="Category"
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select a category</option>
                {categoryList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={description}
              placeholder="Description"
              onChange={(e) => setDescription(e.target.value)}
            />
            <div>
              {" "}
              <h4>Ongoing </h4>{" "}
              <input
                type="checkbox"
                checked={ongoing}
                onChange={(e) => setOngoing(e.target.checked)}
              />
            </div>{" "}
            <div>
              {" "}
              <h4>Completed </h4>{" "}
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
              />
            </div>
            <button type="submit">Add Task</button>
          </form>
        </div>
        {popUp && <PopUp alert={popUp} onClose={() => setPopup("")} />}
      </div>
    </>
  );
}
