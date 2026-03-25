import React from "react";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

function Resume() {
  return (
    <section id="resume" className="max-w-4xl mx-auto px-6 py-32 border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#ffffff05] backdrop-blur-3xl border border-white/10 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-indigo-500/20 transition-colors duration-1000" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-rose-500/20 transition-colors duration-1000" />
        
        <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-10 text-[#f5f5f7] relative z-10 transition-transform duration-700 group-hover:scale-105">
          <FileText size={40} strokeWidth={1.5} />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#f5f5f7] tracking-tight relative z-10">
          Resume.
        </h2>
        
        <p className="text-[#a1a1a6] mb-12 max-w-xl mx-auto text-lg leading-relaxed relative z-10">
          Interested in my background and experience? Download my full resume to get a comprehensive overview of my technical skills, projects, and education.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center relative z-10 mt-8">
          <motion.a 
            href="/resume.pdf.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center gap-3 border border-white/20 bg-white/5 backdrop-blur-md px-8 py-4 rounded-full font-semibold text-[#f5f5f7] hover:border-white/50 transition-all"
          >
            <FileText size={18} strokeWidth={2} /> 
            View Resume
          </motion.a>

          <motion.a 
            href="/resume.pdf.pdf" 
            download="Adhitya_Resume.pdf"
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)", color: "#000" }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center gap-3 bg-[#f5f5f7] text-black px-8 py-4 rounded-full font-semibold shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all"
          >
            <Download size={18} strokeWidth={2} /> 
            Download PDF
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export default Resume;
