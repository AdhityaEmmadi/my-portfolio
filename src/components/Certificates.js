import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

function Certificates() {
  const certifications = [
    { 
      name: "Cloud Computing", 
      org: "NPTEL", 
      date: "Sep '25",
      link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S135870048910482562.pdf"
    },
    { 
      name: "Computational Theory", 
      org: "Link", 
      date: "Aug '25",
      link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_0135015511562403847605/1-f08fcc9e-7381-4a5c-aedf-df66e2a9a645.pdf"
    },
    { 
      name: "Generative AI Solutions", 
      org: "Infosys", 
      date: "Aug '24",
      link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_014157683688415232146/1-debb0fcf-fba9-4746-a81e-3a0b36a75aaa.pdf"
    },
    { 
      name: "ChatGPT-4 Prompt Eng.", 
      org: "Infosys", 
      date: "Aug '24",
      link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_014157693153288192147/1-6fd20257-c397-4fff-a389-75fbd5967240.pdf" 
    },
  ];

  return (
    <section id="certificates" className="max-w-6xl mx-auto px-6 py-24 border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
      >
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-[#f5f5f7]">Certifications.</h2>
          <p className="mt-2 text-[#a1a1a6] text-lg">Continuous learning and professional credentials.</p>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {certifications.map((cert, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-6 rounded-[24px] flex flex-col hover:bg-[#ffffff08] transition-colors"
          >
            <div className="w-12 h-12 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center mb-6 text-[#f5f5f7]">
              <Award size={20} strokeWidth={1.5} />
            </div>
            <h3 className="text-[17px] font-semibold text-[#f5f5f7] mb-2 leading-snug flex-1 tracking-tight">{cert.name}</h3>
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-medium text-[#a1a1a6]">{cert.org}</span>
                {cert.link && (
                  <motion.a whileHover={{ scale: 1.05 }} href={cert.link} target="_blank" rel="noopener noreferrer" className="text-[#0071e3] transition-colors flex items-center gap-1 hover:opacity-80 text-[13px]" title="View Certificate">
                    View <ExternalLink size={12} />
                  </motion.a>
                )}
              </div>
              <span className="text-[12px] text-[#a1a1a6] font-medium">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
