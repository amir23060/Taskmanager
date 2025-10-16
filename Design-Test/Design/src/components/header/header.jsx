import React from "react";
import { Link } from "react-router-dom";
import "../header/header.css";
export function Header({ name }) {
  return (
    <>
      <div className="headerContainer">
        <div className="title">{name}</div>
        <div className="navbar">
          <Link>About us</Link>
          <Link>Contact us</Link>
        </div>
      </div>
    </>
  );
}
