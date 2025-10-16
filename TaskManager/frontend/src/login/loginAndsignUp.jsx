import React, { useState } from "react";
import "./loginandregister.css";
import { Link, useNavigate } from "react-router-dom";
import { PopUp } from "../additions/popUp";
export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = { email, password };
    const res = await fetch("http://localhost:8090/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    const data = await res.json();
    if (res.ok) {
      navigate(`/home/${data.user.id}`, { replace: true });
      localStorage.setItem("token", data.token);
    } else {
      alert(data.message);
    }
  };
  return (
    <>
      <div className="loginConatiner">
        <h1>Log In</h1>
        <div className="loginForm">
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Submit </button>
          </form>
          <p>
            Dont have a accout? <Link to={"/register"}>Register</Link>
          </p>
        </div>
      </div>
    </>
  );
};
export const SignUp = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8090/api/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user.id);

      navigate(`/moreInfo/${data.user.id}`, { replace: true });
      return <PopUp alert={"Sign up succesfull "} />;
    } else {
      alert(data.message);
    }
  };
  return (
    <>
      <div className="loginConatiner">
        <h1>Sign Up</h1>
        <div className="loginForm">
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Submit </button>
          </form>
          <p>
            Already have a accout? <Link to={"/"}>Log in</Link>
          </p>
        </div>
      </div>
    </>
  );
};
