import React from "react";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "School Management",
      tech: "Angular, Django REST, MySQL, Docker",
      desc: "Developed a full-stack CRUD web application with Dockerized backend and deployed frontend. Designed RESTful APIs for rigorous data flow.",
      date: "Feb '26",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Demand Forecasting",
      tech: "Python, NumPy, Pandas, Scikit-learn",
      desc: "Preprocessed time-series ridership data and compared Linear Regression, SARIMA, and Fuzzy Logic models. Reduced RMSE by ~20%.",
      date: "April '25",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Photography AI Bot",
      tech: "React, Tailwind CSS, AI Agent",
      desc: "Built an AI-powered photography assistant delivering real-time composition tips. Designed a responsive UI with fluid functionality.",
      date: "Mar '25",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#f5f5f7]">
          Featured Projects.
        </h2>
        <p className="mt-4 text-[#a1a1a6] text-xl max-w-2xl mx-auto">
          Deep dives into complex algorithms, machine learning, and scalable system architecture.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.02 }}
            className="bg-[#ffffff05] backdrop-blur-2xl border border-white/10 rounded-[32px] overflow-hidden group flex flex-col cursor-default"
          >
            {/* Project Image */}
            <div className="w-full h-56 bg-black relative overflow-hidden flex-shrink-0 border-b border-white/5">
               <img 
                 src={project.image} 
                 alt={project.title} 
                 className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-90 transition-all duration-1000 ease-[0.16,1,0.3,1]" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent z-10" />
            </div>

            <div className="p-8 flex-1 flex flex-col relative z-20">
              <h3 className="text-2xl font-bold text-[#f5f5f7] tracking-tight mb-2">
                {project.title}
              </h3>
              
              <p className="text-xs font-medium text-[#0071e3] mb-5 tracking-widest uppercase">
                {project.tech}
              </p>

              <p className="text-[#a1a1a6] text-[15px] mb-8 flex-1 leading-relaxed">
                {project.desc}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-[#a1a1a6] font-medium bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  {project.date}
                </span>
                <div className="flex gap-3">
                  <motion.a whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }} href="https://github.com/AdhityaEmmadi" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#f5f5f7] hover:bg-white/10 transition-colors" aria-label="Github Repo">
                    <Github size={18} />
                  </motion.a>
                  <motion.a whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#f5f5f7] hover:bg-white/10 transition-colors" aria-label="Live Demo">
                    <ExternalLink size={18} />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;