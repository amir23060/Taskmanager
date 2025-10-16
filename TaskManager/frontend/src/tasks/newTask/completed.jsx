import React, { useState, useEffect } from "react";

import { TaskInfo } from "../taskInfo";

export function CompletedTasks() {
  const [tasks, setTasks] = useState([]);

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

  const completed = tasks.filter((task) => task.completed);

  return <TaskInfo tasks={completed} name={"Completed tasks"}></TaskInfo>;
}
