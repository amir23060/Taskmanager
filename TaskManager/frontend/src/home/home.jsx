import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./home.css";

import { Tasks } from "../tasks/tasks";
import { Menu } from "../additions/menu";
import { Title } from "../additions/title";
export const Home = () => {
  const [user, setUser] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8090/api/user/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
      }
    };
    fetchUser();
  }, [id]);

  return (
    <div>
      <div className="tabbar">
        <div></div>
        <Title name={`Welcome ${user?.name}`} />
        <Menu />
      </div>
      <div className="container">
        <Tasks />
      </div>
    </div>
  );
};
