"use client";

import { useEffect, useRef } from "react";
import { useScroll, useSpring, motion, useTransform } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

// We'll generate an array of image URLs (using a static placeholder for demonstration)
const FRAME_COUNT = 264;
const sequenceUrls = Array.from({ length: FRAME_COUNT }).map(
  (_, i) => `/hero-sequence/ezgif-frame-${(i + 1).toString().padStart(3, '0')}.jpg`
);

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { images, loaded } = useImagePreloader(sequenceUrls);

  // Derive opacity for the text overlays based on scroll progress
  const opacityText1 = useTransform(smoothProgress, [0, 0.3, 0.4], [1, 1, 0]);
  const opacityText2 = useTransform(smoothProgress, [0.6, 0.8, 1], [0, 1, 1]);

  useEffect(() => {
    if (!loaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const progress = smoothProgress.get();
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progress * FRAME_COUNT)
      );
      
      const img = images[frameIndex];
      // Object-fit cover logic
      if (img && img.complete) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio  = Math.max(hRatio, vRatio);
        const centerShiftX = (canvas.width - img.width * ratio) / 2;
        const centerShiftY = (canvas.height - img.height * ratio) / 2;  

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, img.width, img.height,
          centerShiftX, centerShiftY, img.width * ratio, img.height * ratio);  
      }
      animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      // Call render once to update immediately
      const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(smoothProgress.get() * FRAME_COUNT));
      const img = images[frameIndex];
      if (img && img.complete) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio  = Math.max(hRatio, vRatio);
        const centerShiftX = (canvas.width - img.width * ratio) / 2;
        const centerShiftY = (canvas.height - img.height * ratio) / 2;  
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, img.width, img.height, centerShiftX, centerShiftY, img.width * ratio, img.height * ratio);  
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, images, smoothProgress]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-background" id="hero-scroll">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas background mapped to scroll */}
        <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full object-cover" />
        
        {/* Overlay content text layer 1 */}
        <motion.div 
          style={{ opacity: opacityText1 }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
        >
          <h1 className="text-white font-serif text-5xl md:text-7xl lg:text-9xl tracking-lux-wide uppercase mb-8 text-center drop-shadow-2xl">
            Sayohatchi
          </h1>
          <p className="text-white font-sans text-xl md:text-2xl tracking-widest uppercase tracking-lux-wider drop-shadow-md">
            What are you waiting for?
          </p>
        </motion.div>

        {/* Overlay content text layer 2 */}
        <motion.div 
          style={{ opacity: opacityText2 }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
        >
          <a href="#booking" className="pointer-events-auto bg-accent text-white px-10 py-5 rounded-full uppercase tracking-lux-wider font-semibold hover:bg-white hover:text-accent transition-colors duration-500 shadow-xl">
            Schedule
          </a>
        </motion.div>
      </div>
    </div>
  );
}
