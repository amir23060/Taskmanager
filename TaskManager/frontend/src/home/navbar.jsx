import React from "react";
import { Link, useParams } from "react-router-dom";
import "./home.css";
export function Navbar() {
  const id = localStorage.getItem("userId");
  return (
    <>
      <div className="navbar">
        <Link to={`/home/${id}`}>Home</Link>
        <Link to={`/profile/${id}`}>Profile</Link>
        <Link>About</Link>
        <Link>Contacts</Link>
        <Link to={"/"} replace={true}>
          Log Out
        </Link>
      </div>
    </>
  );
}
