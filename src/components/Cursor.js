import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Cursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      // Check if hovering over standard clickable elements
      const isClickable = e.target.tagName.toLowerCase() === 'a' || 
                          e.target.tagName.toLowerCase() === 'button' || 
                          e.target.closest('a') || 
                          e.target.closest('button');
      
      setIsHovering(isClickable);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  const outerVariants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
      transition: { type: "tween", ease: "backOut", duration: 0.15 }
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      scale: 1.5,
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      borderColor: "rgba(255, 255, 255, 0.2)",
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <>
      {/* Hide native cursor completely */}
      <style>{`* { cursor: none !important; }`}</style>
      
      {/* Outer Circle (Trailing/Animated) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm pointer-events-none z-[9998]"
        variants={outerVariants}
        animate={isHovering ? "hover" : "default"}
      />
      
      {/* Inner Dot (Instant) */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{ backgroundColor: isHovering ? "transparent" : "#ffffff" }}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          transition: { type: "tween", ease: "linear", duration: 0 } // no lag for inner dot
        }}
      />
    </>
  );
}

export default Cursor;
