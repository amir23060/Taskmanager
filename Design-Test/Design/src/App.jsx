import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./home/home";
import { Dashboard } from "./components/dashboard/dashboard";
import Förebedelse from "./components/förebedelse";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/work" element={<Förebedelse />}></Route>
        </Routes>
      </Router>
    </>
  );
}
export default App;
