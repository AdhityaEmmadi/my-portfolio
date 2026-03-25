import React from "react";
import { motion } from "framer-motion";

function Education() {
  const educationList = [
    {
      institution: "Lovely Professional University",
      location: "Punjab, India",
      degree: "BTech Computer Science and Engineering",
      score: "CGPA: 6.98",
      date: "Aug '23 \u2013 Present"
    },
    {
      institution: "Sree Chaitanya Jr. College",
      location: "Telangana, India",
      degree: "Intermediate PCM",
      score: "85.6%",
      date: "Jun '20 \u2013 Mar '21"
    },
    {
      institution: "TSMS School",
      location: "Telangana, India",
      degree: "Matriculation",
      score: "CGPA: 9.7",
      date: "Jun '18 \u2013 Mar '19"
    }
  ];

  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-32 border-t border-white/5 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#f5f5f7]">
          Education.
        </h2>
        <p className="mt-4 text-[#a1a1a6] text-xl">Academic background and history.</p>
      </motion.div>

      <div className="relative border-l border-white/10 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0">
        {educationList.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`relative flex flex-col md:flex-row gap-6 mb-16 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            whileHover="hover"
          >
            {/* Timeline Dot (Desktop & Mobile) */}
            <motion.div 
              variants={{ 
                hover: { 
                  scale: 1.15,
                  boxShadow: "0 0 25px 0 rgba(255, 255, 255, 0.4)",
                  borderColor: "rgba(255, 255, 255, 0.6)",
                } 
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-[41px] top-6 w-4 h-4 rounded-full bg-white/20 md:static md:w-16 md:h-16 md:bg-black md:border md:border-white/20 md:flex md:items-center md:justify-center md:z-10 mx-auto self-center shrink-0 transition-all"
            >
               <span className="hidden md:block text-[15px] font-bold tracking-widest text-[#f5f5f7]">0{index + 1}</span>
            </motion.div>

            {/* Desktop Center Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-[-4rem] w-px bg-white/5 transform -translate-x-1/2 -z-10" />

            <motion.div 
              variants={{ hover: { scale: 1.02 } }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-8 md:p-10 rounded-[32px] w-full md:w-[calc(50%-4rem)] transition-colors`}
            >
              <div className="flex flex-col mb-4 gap-2">
                <span className="text-[13px] font-medium text-[#a1a1a6]">{item.date}</span>
                <h3 className="text-xl font-bold text-[#f5f5f7] tracking-tight leading-tight">{item.institution}</h3>
              </div>
              
              <h4 className="text-[#f5f5f7] opacity-80 text-[15px] leading-relaxed mb-6">{item.degree}</h4>
              
              <div className="flex justify-between items-center text-sm pt-6 border-t border-white/5">
                <span className="text-[#a1a1a6]">{item.location}</span>
                <span className="font-semibold text-[#f5f5f7] font-mono tracking-wider">{item.score}</span>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Education;
