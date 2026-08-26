import React from "react";
import "./index.css";
import BootLoader from "./components/BootLoader/BootLoader";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import Reveal from "./components/Reveal/Reveal";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="app">
      <BootLoader />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Reveal><About /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Contact /></Reveal>
    </div>
  );
}
