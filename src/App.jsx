import React, { useState } from "react";
import "./assets/Styles/common.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Components/Header";
import Contact from "./Pages/Contact";

const App = () => {
  const [theme, setTheme] = useState(true);

  return (
    <>
      <Router>
        <Header theme={theme} setTheme={setTheme}  />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About theme={theme} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
