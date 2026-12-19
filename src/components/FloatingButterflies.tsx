"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const butterflies = [
  {
    id: 1,
    size: 70,
    initialX: -30,
    initialY: 60,
    animateX: ["-30vw", "30vw", "60vw", "130vw"],
    animateY: ["60vh", "20vh", "70vh", "-30vh"],
    duration: 25,
    delay: 0,
    rotate: [15, -20, 10, -15],
    scaleX: 1, // Facing natural right
  },
  {
    id: 2,
    size: 90,
    initialX: 130,
    initialY: 30,
    animateX: ["130vw", "70vw", "20vw", "-30vw"],
    animateY: ["30vh", "80vh", "10vh", "130vh"],
    duration: 35,
    delay: 3,
    rotate: [-80, -110, -70, -100], // Flipped and flying left-down
    scaleX: -1, // Flipped horizontally
  },
  {
    id: 3,
    size: 60,
    initialX: 20,
    initialY: 130,
    animateX: ["20vw", "80vw", "40vw", "130vw"],
    animateY: ["130vh", "50vh", "20vh", "-30vh"],
    duration: 28,
    delay: 7,
    rotate: [-45, -10, -30, 0], // Flying steep up-right
    scaleX: 1,
  },
  {
    id: 4,
    size: 80,
    initialX: -30,
    initialY: 80,
    animateX: ["-30vw", "40vw", "90vw", "130vw"],
    animateY: ["80vh", "10vh", "80vh", "130vh"],
    duration: 40,
    delay: 2,
    rotate: [110, 80, 120, 90], // Flying right-down
    scaleX: 1,
  }
];

export default function FloatingButterflies() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "hidden", zIndex: 5 }}>
      {butterflies.map((b) => (
        <motion.div
          key={b.id}
          initial={{
            x: `${b.initialX}vw`,
            y: `${b.initialY}vh`,
          }}
          animate={{
            x: b.animateX,
            y: b.animateY,
            rotate: b.rotate,
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            delay: b.delay,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: b.size,
            height: b.size,
            zIndex: 10,
          }}
        >
          {/* Inner flutter motion wrapper */}
          <motion.div
            animate={{
              y: ["-10%", "10%", "-5%", "15%", "-10%"],
              x: ["-5%", "5%", "-5%", "5%", "-5%"]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
            style={{ width: "100%", height: "100%", transform: `scaleX(${b.scaleX})` }}
          >
            <video
              src="/assets/asset-19.webm"
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
