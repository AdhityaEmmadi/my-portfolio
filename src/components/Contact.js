import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, ArrowUpRight } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-32 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none mix-blend-screen z-0" />

      <div className="grid lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Left Side: Info */}
        <div className="flex flex-col justify-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
            className="text-5xl md:text-[5.5rem] font-bold mb-6 tracking-tighter text-[#f5f5f7] leading-[1.1]"
          >
            Get In <br />
            <span className="text-white">Touch.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} 
            className="text-[#a1a1a6] text-lg leading-relaxed mb-16 max-w-md"
          >
            Currently seeking opportunities to apply intelligence and engineering to complex problems. Let's collaborate.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} 
            className="space-y-8"
          >
            {/* Email */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-[#f5f5f7] group-hover:bg-white/10 group-hover:border-white/20 group-hover:scale-110 transition-all">
                 <Mail size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] text-[#a1a1a6] font-bold tracking-[0.2em] uppercase mb-1">Email</p>
                <a href="mailto:adhityaemmadi1@gmail.com" className="text-xl font-bold text-[#f5f5f7] hover:text-cyan-400 transition-colors">
                  adhityaemmadi1@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-[#f5f5f7] group-hover:bg-white/10 group-hover:border-white/20 group-hover:scale-110 transition-all">
                 <Phone size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] text-[#a1a1a6] font-bold tracking-[0.2em] uppercase mb-1">Phone</p>
                <a href="tel:+916300103485" className="text-xl font-bold text-[#f5f5f7] hover:text-cyan-400 transition-colors">
                  +91 6300103485
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-[#f5f5f7] group-hover:bg-white/10 group-hover:border-white/20 group-hover:scale-110 transition-all">
                 <Linkedin size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] text-[#a1a1a6] font-bold tracking-[0.2em] uppercase mb-1">Network</p>
                <a href="https://www.linkedin.com/in/adhitya-emmadi/" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-[#f5f5f7] hover:text-fuchsia-400 transition-colors flex items-center gap-2">
                  LinkedIn Profile <ArrowUpRight size={16} className="opacity-50" />
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-[#f5f5f7] group-hover:bg-white/10 group-hover:border-white/20 group-hover:scale-110 transition-all">
                 <Github size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] text-[#a1a1a6] font-bold tracking-[0.2em] uppercase mb-1">Repositories</p>
                <a href="https://github.com/AdhityaEmmadi" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-[#f5f5f7] hover:text-fuchsia-400 transition-colors flex items-center gap-2">
                  GitHub Profile <ArrowUpRight size={16} className="opacity-50" />
                </a>
              </div>
            </div>
            
          </motion.div>
        </div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true, margin: "-50px" }} 
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} 
          className="bg-[#ffffff03] backdrop-blur-3xl border border-white/10 p-10 md:p-14 rounded-[40px] shadow-2xl relative h-fit lg:mt-12"
        >
           <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
             <div className="flex flex-col gap-3">
               <label className="text-[11px] font-bold text-[#a1a1a6] tracking-[0.2em] uppercase ml-1">Full Name</label>
               <input 
                 type="text" 
                 placeholder="Your Name" 
                 className="w-full bg-[#1c1c1e]/50 backdrop-blur-md text-[#f5f5f7] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all placeholder:text-[#a1a1a6]/40" 
               />
             </div>

             <div className="flex flex-col gap-3">
               <label className="text-[11px] font-bold text-[#a1a1a6] tracking-[0.2em] uppercase ml-1">Email Address</label>
               <input 
                 type="email" 
                 placeholder="hello@example.com" 
                 className="w-full bg-[#1c1c1e]/50 backdrop-blur-md text-[#f5f5f7] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all placeholder:text-[#a1a1a6]/40" 
               />
             </div>

             <div className="flex flex-col gap-3">
               <label className="text-[11px] font-bold text-[#a1a1a6] tracking-[0.2em] uppercase ml-1">Message</label>
               <textarea 
                 rows="4" 
                 placeholder="Tell me about your project..." 
                 className="w-full bg-[#1c1c1e]/50 backdrop-blur-md text-[#f5f5f7] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-fuchsia-400/50 focus:ring-1 focus:ring-fuchsia-400/50 transition-all resize-none placeholder:text-[#a1a1a6]/40"
               ></textarea>
             </div>

             <motion.button 
               whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.9)" }} 
               whileTap={{ scale: 0.98 }} 
               className="w-full bg-[#f5f5f7] text-black shadow-[0_0_30px_rgba(255,255,255,0.1)] font-bold tracking-widest uppercase text-sm rounded-2xl py-6 mt-6 transition-colors flex items-center justify-center gap-3"
             >
               Send Message <ArrowUpRight size={18} strokeWidth={2.5} />
             </motion.button>
           </form>
        </motion.div>
        
      </div>
    </section>
  );
}

export default Contact;