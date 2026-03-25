import React from "react";
import { motion } from "framer-motion";
import { Trophy, Star, ArrowUpRight } from "lucide-react";

function Achievements() {
  const achievements = [
    {
      title: "Hackerrank 4-star in Python",
      org: "Hackerrank",
      date: "Nov '25",
      link: "https://www.hackerrank.com/profile/adhityaemmadi1",
      icon: <Star size={24} className="text-[#f5f5f7]" strokeWidth={1.5} />
    },
    {
      title: "InnovativeX Hackathon",
      org: "LPU",
      date: "Mar '24",
      link: "/hackathon_certificate.pdf",
      icon: <Trophy size={24} className="text-[#f5f5f7]" strokeWidth={1.5} />
    }
  ];

  return (
    <section id="achievements" className="max-w-4xl mx-auto px-6 py-24 border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
      >
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-[#f5f5f7]">Milestones.</h2>
          <p className="mt-2 text-[#a1a1a6] text-lg">Notable achievements and global rankings.</p>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((item, index) => (
          <motion.a 
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 p-6 rounded-[24px] flex items-center justify-between hover:bg-[#ffffff08] transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 group-hover:border-white/20 transition-all">
                {item.icon}
              </div>
              <div>
                <h3 className="text-[17px] font-semibold text-[#f5f5f7] mb-1 leading-snug tracking-tight group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                <div className="flex gap-2 text-[13px] font-medium">
                  <span className="text-[#a1a1a6]">{item.org}</span>
                  <span className="text-[#6e6e73]">•</span>
                  <span className="text-[#a1a1a6]">{item.date}</span>
                </div>
              </div>
            </div>
            {/* Elegant Hover Arrow */}
            <ArrowUpRight size={20} className="text-[#a1a1a6] shrink-0 opacity-0 group-hover:opacity-100 group-hover:text-cyan-400 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1 ml-4" />
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
