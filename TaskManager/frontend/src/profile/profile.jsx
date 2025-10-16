import React, { useState, useEffect } from "react";
import "./profile.css";
import { IoMenu } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "../home/navbar";
import { Menu } from "../additions/menu";
import { Title } from "../additions/title";
export function Profile() {
  const [user, setUser] = useState([]);
  const { id } = useParams();
  const [show, setShow] = useState(false);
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
    <div className="body">
      <div className="topbar">
        <Title name={"Profile"} />
        <Menu />
      </div>
      <div className="container1">
        <div className="profile">
          <div className="profileInfo">
            <label htmlFor="">Name</label>
            <p>{user.name}</p>
          </div>
          <div className="profileInfo">
            <label htmlFor="">Age</label>
            <p>{user.age}</p>
          </div>
          <div className="profileInfo">
            <label htmlFor="">Work</label>
            <p>{user.work ? user.work : "None"}</p>
          </div>{" "}
          <div id="editprofile">
            <p>
              <Link to={`/editprofile/${id}`}>Edit Profile </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
