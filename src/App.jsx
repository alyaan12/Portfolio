import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";


export default function App() {
  return (
    <div className="bg-[#0a0a0a] text-white scroll-smooth">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      
    </div>
  );
}
