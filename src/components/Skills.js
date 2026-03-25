import React from "react";
import { motion } from "framer-motion";

function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-32 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#f5f5f7]">
          Technical Expertise.
        </h2>
        <p className="mt-4 text-[#a1a1a6] text-xl">Powered by the tools of tomorrow.</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {/* Languages */}
        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] hover:bg-[#ffffff08] transition-colors group cursor-default">
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-105 transition-transform duration-500">
            <span className="text-2xl opacity-80">💻</span>
          </div>
          <h3 className="text-xl font-semibold text-[#f5f5f7] mb-3 tracking-tight">Languages</h3>
          <p className="text-[#a1a1a6] leading-relaxed text-sm">Python, C++, C, HTML, CSS, JavaScript</p>
        </motion.div>

        {/* Frameworks */}
        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] hover:bg-[#ffffff08] transition-colors group cursor-default">
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-105 transition-transform duration-500">
            <span className="text-2xl opacity-80">📱</span>
          </div>
          <h3 className="text-xl font-semibold text-[#f5f5f7] mb-3 tracking-tight">Frameworks</h3>
          <p className="text-[#a1a1a6] leading-relaxed text-sm">Django, Flask, Angular, React, Tailwind</p>
        </motion.div>

        {/* Tools/Platforms */}
        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] hover:bg-[#ffffff08] transition-colors group cursor-default">
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-105 transition-transform duration-500">
            <span className="text-2xl opacity-80">⚙️</span>
          </div>
          <h3 className="text-xl font-semibold text-[#f5f5f7] mb-3 tracking-tight">Tools & Platforms</h3>
          <p className="text-[#a1a1a6] leading-relaxed text-sm">MySQL, Google Colab, Jupyter, Git, Docker</p>
        </motion.div>

        {/* Soft Skills */}
        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] hover:bg-[#ffffff08] transition-colors group cursor-default">
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-105 transition-transform duration-500">
            <span className="text-2xl opacity-80">💡</span>
          </div>
          <h3 className="text-xl font-semibold text-[#f5f5f7] mb-3 tracking-tight">Cognitive</h3>
          <p className="text-[#a1a1a6] leading-relaxed text-sm">Problem-solving, Adaptable, Quick Learner</p>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Skills;