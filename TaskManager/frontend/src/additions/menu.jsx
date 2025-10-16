import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { Navbar } from "../home/navbar";
import "./additions.css";
export function Menu() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <IoMenu className="menu" onClick={() => setShow(!show)} />
      {show && <Navbar />}
    </div>
  );
}
