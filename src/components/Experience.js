import React from "react";
import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      company: "Cipher Schools (Edtech)",
      role: "DSA using C++ Training",
      date: "Jun '25 \u2013 Aug '25",
      points: [
        "Developed a C++ project implementing key data structure and algorithms (linked lists, stacks, queues, trees, and graphs).",
        "Applied OOP principles and dynamic memory management to design clean, modular, and maintainable code.",
        "Analyzed and optimized time and space complexity, followed by thorough testing and debugging using edge cases to ensure efficiency and reliability."
      ]
    }
  ];

  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-32 border-t border-white/5 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#f5f5f7]">
          Experience.
        </h2>
        <p className="mt-4 text-[#a1a1a6] text-xl">Professional training and development.</p>
      </motion.div>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-10 md:p-12 rounded-[32px] hover:bg-[#ffffff08] transition-colors"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-8 gap-4 border-b border-white/5 pb-8">
              <div>
                <h3 className="text-2xl font-bold text-[#f5f5f7] mb-2 tracking-tight">{exp.role}</h3>
                <h4 className="text-[17px] text-[#a1a1a6] font-medium">{exp.company}</h4>
              </div>
              <div className="shrink-0 flex items-center">
                <span className="text-[13px] text-[#a1a1a6] font-medium tracking-wide bg-white/5 px-4 py-2 rounded-full border border-white/5">
                  {exp.date}
                </span>
              </div>
            </div>

            <ul className="space-y-5">
              {exp.points.map((point, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#f5f5f7] mt-2.5 opacity-50 shrink-0" />
                  <p className="text-[#f5f5f7] opacity-80 leading-relaxed text-[15px]">{point}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
