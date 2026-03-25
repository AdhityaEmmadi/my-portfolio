import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const Typewriter = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 1500);
      return () => clearTimeout(timeout);
    }
    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 40 : 100);
    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, words]);

  return (
    <span className="text-[#f5f5f7] border-r-2 border-[#a1a1a6] pr-1 font-semibold tracking-tight">
      {words[index].substring(0, subIndex)}
    </span>
  );
};

function Hero() {
  const roles = ["AI & ML Engineer", "Data Analyst", "Full-Stack Developer", "Software Engineer"];

  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center text-center min-h-[90vh] px-6 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[160px] pointer-events-none mix-blend-screen" />

      {/* Photo Placeholder */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} 
        className="relative z-10 mb-8 mt-12 group cursor-pointer"
      >
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-[2rem] md:rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mx-auto overflow-hidden flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-500">
          <span className="text-[#a1a1a6] text-sm group-hover:scale-105 transition-transform duration-500 tracking-wide font-medium">Upload Photo</span>
        </div>
      </motion.div>

      {/* Big Name */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-6xl md:text-[5rem] font-bold mb-4 tracking-tighter z-10 leading-none text-white drop-shadow-2xl"
      >
        Adhitya Emmadi
      </motion.h1>

      {/* Typewriter Roles */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} 
        className="text-2xl md:text-3xl font-medium tracking-tight mb-8 z-10 text-[#f5f5f7] flex flex-wrap justify-center items-center"
      >
        <Typewriter words={roles} />
      </motion.div>

      {/* Small tagline */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="text-[#a1a1a6] max-w-3xl text-base md:text-xl mb-12 z-10 leading-relaxed font-light"
      >
        I'm a passionate engineer who thrives at the intersection of <strong className="text-white font-semibold flex-inline">machine learning</strong>, <strong className="text-white font-semibold flex-inline">data analysis</strong>, and <strong className="text-white font-semibold flex-inline">full-stack web development</strong>. 
        Whether I'm training predictive models in Python, crafting robust code structures, or designing highly interactive data-driven applications, my ultimate goal is to build intelligent, scalable solutions that solve real-world problems. Let's create something extraordinary.
      </motion.p>

      {/* Action Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row gap-5 z-10"
      >
        <motion.a 
          href="/resume.pdf.pdf"
          download="Adhitya_Resume.pdf"
          whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)", color: "#000000" }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center gap-2 bg-[#f5f5f7] text-black px-8 py-4 rounded-full font-semibold transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)]"
        >
          <FileText size={18} /> Download Resume
        </motion.a>
        
        <motion.a 
          href="#contact" 
          whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
          transition={{ duration: 0.3 }}
          className="border border-[#ffffff33] bg-[#ffffff08] backdrop-blur-2xl px-8 py-4 rounded-full font-semibold text-[#f5f5f7] transition-all flex items-center justify-center hover:border-[#ffffff66]"
        >
          Contact Me
        </motion.a>
      </motion.div>
    </section>
  );
}

export default Hero;