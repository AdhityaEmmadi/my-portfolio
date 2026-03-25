import React, { useState, useEffect } from "react";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`w-full z-[100] transition-all duration-500 ${isScrolled ? 'fixed top-0 left-0 bg-[#000000c0] backdrop-blur-3xl border-b border-white/5 py-4' : 'absolute top-0 left-0 bg-transparent py-8'}`}>
      <div className="flex justify-between items-center px-6 md:px-10 max-w-7xl mx-auto">
        <h1 className="text-xl font-bold text-[#f5f5f7] tracking-tight">Adhitya.</h1>
  
        <div className={`hidden lg:flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-[#a1a1a6] font-medium justify-end transition-all ${isScrolled ? '' : 'bg-[#ffffff05] py-3 px-8 rounded-full border border-white/5 backdrop-blur-2xl'}`}>
          <a href="#home" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Home</a>
          <a href="#skills" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Skills</a>
          <a href="#projects" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Projects</a>
          <a href="#certificates" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Certifications</a>
          <a href="#achievements" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Achievements</a>
          <a href="#resume" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Resume</a>
          <a href="#experience" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Experience</a>
          <a href="#education" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Education</a>
          <a href="#contact" className="hover:text-[#f5f5f7] hover:-translate-y-0.5 inline-block transition-all duration-300">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;