"use client";

import React, { useEffect, useRef, useState } from "react";
import VaporizeTextCycle from "@/components/ui/vapour-text-effect";
import styles from "@/app/page.module.css";

export default function VapourNarrative() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [fontSize, setFontSize] = useState("32px");

  useEffect(() => {
    // Handle responsive font size
    const updateFontSize = () => {
      setFontSize(window.innerWidth < 768 ? "32px" : "64px");
    };
    
    updateFontSize();
    window.addEventListener("resize", updateFontSize);
    return () => window.removeEventListener("resize", updateFontSize);
  }, []);

  useEffect(() => {
    if (isComplete) return;

    const handleScroll = () => {
      if (!sectionRef.current || isComplete) return;
      const rect = sectionRef.current.getBoundingClientRect();
      
      // If the section is taking up the viewport (allow small margin of error)
      if (rect.top <= 10 && rect.bottom >= window.innerHeight * 0.9) {
        if (!isLocked) {
          window.scrollTo({ top: sectionRef.current.offsetTop });
          setIsLocked(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLocked, isComplete]);

  useEffect(() => {
    if (isLocked) {
      document.body.style.overflow = "hidden";
      // To prevent Lenis scroll if they are using it
      document.documentElement.classList.add("lenis-stopped");
    } else {
      document.body.style.overflow = "";
      document.documentElement.classList.remove("lenis-stopped");
    }
    
    return () => {
      document.body.style.overflow = "";
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [isLocked]);

  return (
    <section
      ref={sectionRef}
      className={styles.videoSection}
      style={{ overflow: "hidden" }} // ensure scroll lock works perfectly without jitter
    >
      <div className={styles.videoStickyContainer}>
        <div className={styles.videoWrapper}>
          {/* Background Blurred Mirror */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className={styles.videoBackgroundMirror}
          >
            <source src="/assets/asset-17.mp4" type="video/mp4" />
          </video>
          
          {/* Foreground Main Video */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className={styles.cinematicVideo}
          >
            <source src="/assets/asset-17.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Text Overlay */}
        <div style={{ position: "absolute", zIndex: 10, width: "100%", maxWidth: "800px", height: "100%", padding: "0 24px" }}>
          <VaporizeTextCycle
          texts={[
            "idk yrr...",
            "but my mind still goes back to you again and again",
            "maine khudko distract karne ki bohot try ki",
            "but it didn't really work tbh",
            "everything just feels a little weird without you now",
            "pata nahi kya ho gaya hai mujhe 😭",
            "but i still think about you randomly",
            "like...",
            "all the time."
          ]}
          font={{
            fontFamily: '"Inter", sans-serif',
            fontSize: fontSize,
            fontWeight: 400
          }}
          color="rgb(255, 255, 255)"
          spread={3}
          density={8}
          animation={{
            vaporizeDuration: 2.5,
            fadeInDuration: 1.5,
            waitDuration: 1.5
          }}
          direction="left-to-right"
          alignment="center"
          loop={false}
          onComplete={() => {
            setIsComplete(true);
            setIsLocked(false);
          }}
        />
        </div>
      </div>
    </section>
  );
}
