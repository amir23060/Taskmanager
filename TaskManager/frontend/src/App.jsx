import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import React from "react";
import { Login, SignUp } from "./login/loginAndsignUp";
import { MoreInfo } from "./login/moreinfo";
import { Home } from "./home/home";
import { AddTask } from "./tasks/addTask";
import { NewTasks } from "./tasks/newTask/newTask";
import { Profile } from "./profile/profile";
import { EditProfile } from "./profile/editprofile";
import { CompletedTasks } from "./tasks/newTask/completed";
import { OngoingTasks } from "./tasks/newTask/ongoing";
export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<SignUp />} />
          <Route path="/moreInfo/:id" element={<MoreInfo />} />
          <Route path="/home/:id" element={<Home />} />
          <Route path="/addTask" element={<AddTask />} />
          <Route path="/newTasks" element={<NewTasks />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/editprofile/:id" element={<EditProfile />} />
          <Route path="/completedTasks" element={<CompletedTasks />} />
          <Route path="/ongoingTasks" element={<OngoingTasks />} />
        </Routes>
      </Router>
    </>
  );
}
