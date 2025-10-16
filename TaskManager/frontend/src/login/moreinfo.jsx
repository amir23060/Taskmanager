import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PopUp } from "../additions/popUp";
export const MoreInfo = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [userName, setUsername] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = { name, age, userName };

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
        navigate(`/home/${data._id}`); // ✅ fixed navigation
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Network error");
    }
  };

  return (
    <>
      <PopUp alert={"Welcome, now fill the rest of the information"} onClose={()=> set}/>
      <div className="loginConatiner">
        <h1>User Information</h1>
        <div className="loginForm">
          {" "}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={name}
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="number"
              value={age}
              placeholder="Age"
              onChange={(e) => setAge(e.target.value)}
            />
            <input
              type="text"
              value={userName}
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
};
