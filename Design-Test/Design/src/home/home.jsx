import React from "react";
import pic2 from "../assets/picture1.png";
import "../home/home.css";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="info">
        <div className="picture">
          <img src={pic2} alt="" />{" "}
        </div>
        <div className="headline">Amir Ahmadi</div>
        <div className="bio">Frontend Developer</div>
        <div className="describe">
          <p>
            Frontend developer passionate about crafting responsive,
            user-friendly, and visually appealing web interfaces. Skilled in
            modern technologies like HTML, CSS, JavaScript, and React, with a
            focus on clean code, accessibility, and performance optimization
          </p>
        </div>
        <button type="button" onClick={() => navigate("/dashboard")}>
          Check out!
        </button>
      </div>
    </div>
  );
}
