"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function TransitionText() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40%" });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isInView) {
      const t1 = setTimeout(() => setStep(1), 500);  // Show Line 1
      const t2 = setTimeout(() => setStep(2), 5000); // Hide Line 1
      const t3 = setTimeout(() => setStep(3), 6000); // Show Line 2
      
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }
  }, [isInView]);

  return (
    <div 
      ref={ref} 
      style={{ 
        position: "absolute", 
        top: 0, 
        left: 0, 
        width: "100%", 
        height: "100%", 
        display: "flex", 
        flexDirection: "column", 
        justifyContent: "center", 
        alignItems: "center", 
        zIndex: 20, 
        pointerEvents: "none",
        transform: "translateY(-3cm)"
      }}
    >
      
      {/* LINE 1 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: step === 1 ? 1 : 0, 
          y: step === 0 ? 20 : (step === 1 ? 0 : -20) 
        }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{ 
          position: "absolute", 
          textAlign: "center", 
          fontFamily: '"Inter", sans-serif', 
          color: "#fff",
          textShadow: "0 10px 30px rgba(0,0,0,0.8)"
        }}
      >
        <div style={{ fontSize: "clamp(1.2rem, 3vw, 2.5rem)", fontWeight: 300, marginBottom: "10px", opacity: 0.9 }}>
          pata nahi tum mujhe
        </div>
        <div style={{ fontSize: "clamp(1.5rem, 4vw, 3.5rem)", fontWeight: 600 }}>
          miss karti bhi ho ya nahi
        </div>
      </motion.div>

      {/* LINE 2 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: step >= 3 ? 1 : 0, 
          y: step < 3 ? 20 : 0 
        }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{ 
          position: "absolute", 
          textAlign: "center", 
          fontFamily: '"Inter", sans-serif', 
          color: "#fff",
          textShadow: "0 10px 30px rgba(0,0,0,0.8)"
        }}
      >
        <div style={{ fontSize: "clamp(1.2rem, 3vw, 2.5rem)", fontWeight: 300, marginBottom: "10px", opacity: 0.9 }}>
          but my brain still finds ways
        </div>
        <div style={{ fontSize: "clamp(1.5rem, 4vw, 3.5rem)", fontWeight: 600 }}>
          to go back to you 😭
        </div>
      </motion.div>

    </div>
  );
}
