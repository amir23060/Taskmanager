import React, { useState, useEffect } from "react";
import "./profile.css";
import { IoMenu } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import { Navbar } from "../home/navbar";
import { Menu } from "../additions/menu";
import { Title } from "../additions/title";
export function EditProfile() {
  const token = localStorage.getItem("token");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const [editUser, setEdituser] = useState({
    name: "",
    age: "",
    work: "",
  });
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
        setEdituser({
          name: data.name,
          age: data.age,
          work: data.work,
        });
      }
    };
    fetchUser();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = {
      name: editUser.name,
      age: editUser.age,
      work: editUser.work,
    };

    try {
      const res = await fetch(`http://localhost:8090/api/user/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (res.ok) {
        navigate(`/profile/${data._id}`);
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Network error");
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEdituser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div className="body">
      <Menu />
      <Title name={"Edit"} />
      <div className="container1">
        <div className="profile">
          <form onSubmit={handleSubmit}>
            <div className="profileInfo">
              <label htmlFor="">Name</label>
              <input
                type="text"
                value={editUser.name}
                onChange={handleChange}
                name="name"
              />
            </div>
            <div className="profileInfo">
              <label htmlFor="">Age</label>
              <input
                type="number"
                value={editUser.age}
                onChange={handleChange}
                name="age"
              />
            </div>
            <div className="profileInfo">
              <label htmlFor="">Work</label>
              <input
                type="text"
                value={editUser.work}
                onChange={handleChange}
                name="work"
              />
            </div>{" "}
            <div className="buttons">
              <button id="save" type="submit">
                Save
              </button>
              <button
                id="cancel"
                type="button"
                onClick={() => navigate(`/profile/${id}`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
