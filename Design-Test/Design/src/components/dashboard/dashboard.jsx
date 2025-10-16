import React from "react";
import { Header } from "../header/header";
import "./dashboard.css";
import { useNavigate } from "react-router-dom";
export function Dashboard() {
  const nav = useNavigate();
  return (
    <>
      <Header name={"Dashboard"} />
      <div className="dashboard">
        <div className="aboutme">
          <div className="aboutTitle">
            <p>About me</p>
          </div>
          <div className="aboutText">
            <p>
              My name is Amir, and I’m in my second and final year of the
              Frontend Developer program at Jensen Yrkeshögskolan. Over the past
              one and a half years, I’ve learned how to collaborate effectively
              in projects and deliver solutions that align with client needs.
              I’m passionate about creating user-friendly and visually appealing
              web experiences, and I’m excited to continue growing as a frontend
              developer.
            </p>
          </div>
        </div>
        <div className="skills">
          <div className="skillTitle"></div>
          <div className="skillText"></div>
        </div>
        <button onClick={() => nav("/work")}>förebedelse</button>
      </div>
    </>
  );
}
