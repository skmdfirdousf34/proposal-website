'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './page.module.css';

import ScrollyCanvas from '@/components/ScrollyCanvas';
import FloatingMemories from '@/components/FloatingMemories';
import VaporizeTextCycle from '@/components/ui/vapour-text-effect';
import FloatingButterflies from '@/components/FloatingButterflies';
import TransitionText from '@/components/TransitionText';
import ConfessionVideo from '@/components/ConfessionVideo';
import TVVideoSection from '@/components/TVVideoSection';
import MirrorVideoSection from '@/components/MirrorVideoSection';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // --- MANUAL POSITIONING CONFIGURATION ---
  // Tweak these values to manually position the flower partition
  const flowerPartitionConfig = {
    top: '6%',             // Vertical position relative to the newspaper section
    translateY: '-48%',    // Fine-tuning the vertical offset (-50% means exactly half inside, half outside)
    scale: 1,              // Adjust to make the partition larger or smaller (e.g. 1.2 for 20% larger)
    zIndex: 15             // Layering order
  };

  // Tweak these values to position the Deepshikha image
  const deepshikhaImageConfig = {
    top: '25%',            // Vertical position from the top of the newspaper section
    left: '5%',            // Horizontal position from the left side
    width: '35%',          // Base size of the image
    scale: 4,              // Scale multiplier (e.g., 1.2 for 20% larger, 0.8 for smaller)
    rotate: '-3deg',       // Slight tilt for aesthetic appeal
    zIndex: 5              // Layering (above background, below top-level UI)
  };

  // Tweak these values to position the Pillar image
  const pillarImageConfig = {
    top: '53%',            // Vertical position
    right: '5%',           // Horizontal position from the right side (using right instead of left for the other side)
    width: '20%',          // Base size of the image
    scale: 4,              // Scale multiplier
    rotate: '0deg',        // Rotation
    zIndex: 4              // Layering
  };

  // Tweak these values to position the Teddy image
  const teddyImageConfig = {
    top: '18%',            // Vertical position
    left: '75%',           // Horizontal position
    width: '15%',          // Base size of the image
    scale: 4,              // Scale multiplier
    rotate: '5deg',        // Rotation
    zIndex: 6              // Layering
  };

  // Tweak these values to position the Cat image (Bottom Left)
  const catImageConfig = {
    bottom: '9%',          // Vertical position from the bottom
    left: '10%',            // Horizontal position from the left
    width: '20%',          // Base size of the image
    scale: 5,              // Scale multiplier
    rotate: '-5deg',       // Rotation
    zIndex: 6              // Layering
  };

  // Confession Section Animation
  const confessionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: confessionProgress } = useScroll({
    target: confessionRef,
    offset: ["start start", "end end"]
  });

  const confessionOpacity1 = useTransform(confessionProgress, [0, 0.2, 0.4, 0.5], [0, 1, 1, 0]);
  const confessionOpacity2 = useTransform(confessionProgress, [0.4, 0.6, 0.8, 0.9], [0, 1, 1, 0]);
  const confessionScale = useTransform(confessionProgress, [0, 0.5], [0.8, 1]);

  // Narrative Text Animation State
  const videoSectionRef = useRef<HTMLElement>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [fontSize, setFontSize] = useState("32px");

  useEffect(() => {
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
      if (!videoSectionRef.current || isComplete) return;
      const rect = videoSectionRef.current.getBoundingClientRect();
      // Lock if section reaches top and is still mostly in view
      if (rect.top <= 5 && rect.bottom > window.innerHeight / 2) {
        if (!isLocked) {
          if (typeof window !== 'undefined' && (window as any).lenis) {
            (window as any).lenis.scrollTo(videoSectionRef.current, { immediate: true });
          } else {
            window.scrollTo({ top: videoSectionRef.current.offsetTop });
          }
          setIsLocked(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLocked, isComplete]);

  useEffect(() => {
    if (isLocked) {
      if (typeof window !== 'undefined' && (window as any).lenis) {
        (window as any).lenis.stop();
      }
      document.body.style.overflow = "hidden";
      document.documentElement.classList.add("lenis-stopped");

      const preventScroll = (e: Event) => e.preventDefault();
      const preventKeyScroll = (e: KeyboardEvent) => {
        if (['ArrowDown', 'ArrowUp', 'Space', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.code)) {
          e.preventDefault();
        }
      };

      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });
      window.addEventListener('keydown', preventKeyScroll, { passive: false });

      return () => {
        if (typeof window !== 'undefined' && (window as any).lenis) {
          (window as any).lenis.start();
        }
        document.body.style.overflow = "";
        document.documentElement.classList.remove("lenis-stopped");
        window.removeEventListener('wheel', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
        window.removeEventListener('keydown', preventKeyScroll);
      };
    }
  }, [isLocked]);

  return (
    <main className={styles.main} ref={containerRef}>

      {/* 1. HERO SECTION (Scrollytelling Canvas) */}
      <ScrollyCanvas />

      {/* 1.5. CINEMATIC VIDEO SECTION WITH NARRATIVE OVERLAY */}
      <section className={styles.videoSection} ref={videoSectionRef}>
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
          <div style={{ position: "absolute", zIndex: 10, width: "100%", maxWidth: "800px", height: "100%", padding: "0 24px", pointerEvents: "none", transform: "translateY(-6cm)" }}>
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
              color="#FFD700"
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

      {/* 1.8. IMAGE TRANSITION SECTION — TV Video */}
      <section style={{
        width: '100%',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        marginTop: '-30vh',
        zIndex: 6,
      }}>
        <TVVideoSection />
      </section>

      {/* 2CM CLOUD GAP */}
      <div style={{
        width: '100%',
        height: '1.6cm',
        position: 'relative',
        overflow: 'visible',
        zIndex: 7,
        background: 'transparent',
      }}>
        {/* cloud1.png — RIGHT, behind */}
        <img src="/assets/cloud3.webp" alt="" style={{
          position: 'absolute',
          top: '-270px',
          right: '-30%',
          width: '115%',
          zIndex: 1,
          pointerEvents: 'none',
        }} />
        {/* cloud3.webp — LEFT, on top */}
        <img src="/assets/cloud3.webp" alt="" style={{
          position: 'absolute',
          top: '-270px',
          left: '-35%',
          width: '115%',
          zIndex: 2,
          pointerEvents: 'none',
        }} />
      </div>



      {/* 2. CONFESSION SECTION */}
      <section className={styles.confessionSection} ref={confessionRef} style={{ position: 'relative' }}>

        {/* Sticky Layered Background with Video */}
        <div className={styles.confessionBg}>
          <ConfessionVideo />
        </div>

        <div className={styles.stickyContainer} style={{ position: 'sticky', zIndex: 10 }}>
          <div className={styles.confessionTextContainer}>
            <motion.div
              style={{ opacity: confessionOpacity1, scale: confessionScale, position: 'absolute', width: '100%', height: '100%', left: 0, top: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <h2 className={styles.confessionText}>
                Gusse mein aake maine wo sab bol diya jo main <span className={styles.highlight}>kabhi mean nahi karta tha.</span><br /><br />
                <span style={{ fontSize: '0.7em' }}>Jab maine kaha "tera 12 baja dunga", I was just being an idiot. I was blinded by anger.</span>
              </h2>
            </motion.div>

            <motion.div
              style={{ opacity: confessionOpacity2, scale: confessionScale, position: 'absolute', width: '100%', height: '100%', left: 0, top: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <h2 className={styles.confessionText}>
                Kabhi kabhi abhi bhi tumhari <span className={styles.highlight}>photos</span> dekh leta hu...<br /><br />
                <span style={{ fontSize: '0.7em' }}>Probably jitna nahi dekhna chahiye <span className={styles.highlight}>usse zyada.</span></span>
              </h2>
            </motion.div>
          </div>
        </div>
      </section>
      <MirrorVideoSection />

      {/* NEWSPAPER SECTION */}
      <section style={{
        width: '100%',
        minHeight: '100vh',
        position: 'relative',
        zIndex: 10
      }}>
        {/* FLOWER PARTITION */}
        <div style={{
          position: 'absolute',
          top: flowerPartitionConfig.top,
          left: 0,
          width: '100%',
          transform: `translateY(${flowerPartitionConfig.translateY}) scale(${flowerPartitionConfig.scale})`,
          zIndex: flowerPartitionConfig.zIndex,
          pointerEvents: 'none',
          display: 'flex',
          justifyContent: 'center'
        }}>
          <img
            src="/assets/flowerpartition1.png"
            alt="Flower Partition"
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
        </div>

        <img
          src="/assets/Newspaperbg.jpg"
          alt="Newspaper"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 1
          }}
        />

        {/* DEEPSHIKHA IMAGE */}
        <img
          src="/assets/deepshikhaimage1.png"
          alt="Deepshikha"
          style={{
            position: 'absolute',
            top: deepshikhaImageConfig.top,
            left: deepshikhaImageConfig.left,
            width: deepshikhaImageConfig.width,
            transform: `rotate(${deepshikhaImageConfig.rotate}) scale(${deepshikhaImageConfig.scale})`,
            zIndex: deepshikhaImageConfig.zIndex,
            height: 'auto',
            objectFit: 'contain'
          }}
        />

        {/* PILLAR IMAGE */}
        <img
          src="/assets/pillar.png"
          alt="Pillar"
          style={{
            position: 'absolute',
            top: pillarImageConfig.top,
            right: pillarImageConfig.right,
            width: pillarImageConfig.width,
            transform: `rotate(${pillarImageConfig.rotate}) scale(${pillarImageConfig.scale})`,
            zIndex: pillarImageConfig.zIndex,
            height: 'auto',
            objectFit: 'contain'
          }}
        />

        {/* TEDDY IMAGE */}
        <img
          src="/assets/teddy.png"
          alt="Teddy"
          style={{
            position: 'absolute',
            top: teddyImageConfig.top,
            left: teddyImageConfig.left,
            width: teddyImageConfig.width,
            transform: `rotate(${teddyImageConfig.rotate}) scale(${teddyImageConfig.scale})`,
            zIndex: teddyImageConfig.zIndex,
            height: 'auto',
            objectFit: 'contain'
          }}
        />

        {/* CAT IMAGE */}
        <img
          src="/assets/catimage.png"
          alt="Cat"
          style={{
            position: 'absolute',
            bottom: catImageConfig.bottom,
            left: catImageConfig.left,
            width: catImageConfig.width,
            transform: `rotate(${catImageConfig.rotate}) scale(${catImageConfig.scale})`,
            zIndex: catImageConfig.zIndex,
            height: 'auto',
            objectFit: 'contain'
          }}
        />
      </section>

    </main>
  );
}
