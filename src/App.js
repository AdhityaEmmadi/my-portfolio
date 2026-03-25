import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Achievements from "./components/Achievements";
import Resume from "./components/Resume";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
function App() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#f5f5f7] selection:bg-white/20 selection:text-white antialiased">
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <Skills />
        <Projects />
        <Certificates />
        <Achievements />
        <Resume />
        <Experience />
        <Education />
        <Contact />
      </main>
    </div>
  );
}

export default App;