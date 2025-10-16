import React, { useState, useEffect } from "react";

import { TaskInfo } from "../taskInfo";

export function OngoingTasks() {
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

  const ongoing = tasks.filter((task) => task.ongoing);

  return <TaskInfo tasks={ongoing} name={"Ongoing tasks"}></TaskInfo>;
}
