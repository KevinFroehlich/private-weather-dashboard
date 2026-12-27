import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import { DisplayWeatherData } from "../components/DisplayWeatherData";

export default (
  <Router>
    <Routes>
      <Route path="/weather" element={ <DisplayWeatherData/>}/>
      <Route path="/" element={<Home />} />
    </Routes>
  </Router>
);