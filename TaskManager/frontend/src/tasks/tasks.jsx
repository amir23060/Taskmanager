import React, { useEffect, useState } from "react";
import "./tasks.css";
import { useNavigate } from "react-router-dom";
export function Tasks() {
  const [tasks, setTasks] = useState([]);
  const navigation = useNavigate();
  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8090/api/task", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setTasks(data);
      }
    };
    fetchTasks();
  }, []);
  const newTasks = tasks.filter((task) => !task.ongoing && !task.completed);
  const ongoingTasks = tasks.filter((task) => task.ongoing);
  const completedTasks = tasks.filter((task) => task.completed);
  const renderTasks = (list, emptyMessage) =>
    list.length > 0 ? (
      list.map((task) => <li key={task._id}>{task.taskName}</li>)
    ) : (
      <h4>{emptyMessage}</h4>
    );
  return (
    <>
      <div className="miniContainer">
        {" "}
        <div className="new">
          <div className="newTask" onClick={() => navigation("/newTasks")}>
            <h2>New Task</h2>
            <div>
              <ul>{renderTasks(newTasks, "No new tasks")}</ul>
            </div>
          </div>
        </div>
        <div className="ongoing">
          <div
            className="ongoingTask"
            onClick={() => navigation("/ongoingTasks")}
          >
            <h2>Ongoing Task</h2>
            <div>
              <ul>{renderTasks(ongoingTasks, "No ongoing tasks")}</ul>
            </div>
          </div>
        </div>
        <div className="completed">
          <div
            className="completedTask"
            onClick={() => navigation("/completedTasks")}
          >
            <h2>Completed Task</h2>
            <div>
              <ul>{renderTasks(completedTasks, "No tasks completed")}</ul>
            </div>
          </div>
        </div>
      </div>
      <div className="mindiv">
        <div className="addnew" onClick={() => navigation("/addTask")}>
          Add new tasks
        </div>
      </div>
    </>
  );
}
